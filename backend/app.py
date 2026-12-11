from __future__ import annotations

import hmac
import json
import os
import re
from datetime import date, datetime, timezone
from functools import wraps
from pathlib import Path

from flask import Flask, current_app, jsonify, request, send_from_directory

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = Path(__file__).resolve().parent / "data"
SEED_MENU = DATA_DIR / "menu.json"
DIST_DIR = ROOT / "dist"


def load_local_env() -> None:
    """Load simple KEY=value settings from the project .env file."""
    env_file = ROOT / ".env"
    if not env_file.is_file():
        return
    for raw_line in env_file.read_text(encoding="utf-8-sig").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


def get_supabase():
    """Create and cache the server-only Supabase client."""
    client = current_app.config.get("SUPABASE_CLIENT")
    if client:
        return client
    url = current_app.config["SUPABASE_URL"]
    key = current_app.config["SUPABASE_SERVICE_ROLE_KEY"]
    if not url or not key:
        raise RuntimeError("Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.")
    from supabase import create_client

    client = create_client(url, key)
    current_app.config["SUPABASE_CLIENT"] = client
    return client


def db_required(handler):
    @wraps(handler)
    def wrapped(*args, **kwargs):
        try:
            get_supabase()
            return handler(*args, **kwargs)
        except Exception as exc:
            current_app.logger.exception("Supabase request failed")
            if "not configured" in str(exc).lower():
                message = str(exc)
            else:
                message = "Could not reach Supabase. Check the backend log and Supabase table setup."
            return jsonify(error=message), 503

    return wrapped


def admin_required(handler):
    @wraps(handler)
    def wrapped(*args, **kwargs):
        expected = current_app.config["ADMIN_PASSWORD"]
        if not expected:
            return jsonify(error="Admin is disabled. Set ADMIN_PASSWORD in .env and restart the backend."), 503
        auth = request.headers.get("Authorization", "")
        supplied = auth[7:] if auth.startswith("Bearer ") else ""
        if not supplied or not hmac.compare_digest(supplied, expected):
            return jsonify(error="The admin password is incorrect or missing."), 401
        return handler(*args, **kwargs)

    return wrapped


def clean_text(payload: dict, key: str, label: str, minimum: int = 1, maximum: int = 500):
    value = payload.get(key, "")
    if not isinstance(value, str):
        return None, f"{label} must be text."
    value = value.strip()
    if len(value) < minimum:
        return None, f"Enter {label.lower()} (at least {minimum} characters)."
    if len(value) > maximum:
        return None, f"{label} must be {maximum} characters or fewer."
    return value, None


def validate_phone(value: str) -> bool:
    digits = re.sub(r"[\s-]", "", value)
    digits = re.sub(r"^(\+91|91|0)", "", digits)
    return bool(re.fullmatch(r"[6-9]\d{9}", digits))


def json_bool(value) -> bool:
    return value is True or value == 1 or value == "true" or value == "on"


def menu_payload(payload: dict):
    if not isinstance(payload, dict):
        return None, "Send a JSON object."
    name, error = clean_text(payload, "name", "Dish name", maximum=100)
    if error:
        return None, error
    category, error = clean_text(payload, "category", "Category", maximum=60)
    if error:
        return None, error
    description = payload.get("description", "")
    image = payload.get("image", "")
    if not isinstance(description, str) or len(description.strip()) > 500:
        return None, "Description must be 500 characters or fewer."
    if not isinstance(image, str) or len(image.strip()) > 500:
        return None, "Image must be a URL or local filename under 500 characters."
    image = image.strip()
    if image and not image.startswith(("https://", "http://")) and not re.fullmatch(r"[A-Za-z0-9._-]+", image):
        return None, "Image must be an http(s) URL or a simple filename."
    price = payload.get("price")
    if price in (None, ""):
        price = None
    else:
        try:
            price = int(price)
            if price < 0 or price > 100000:
                return None, "Price must be between 0 and 100000 rupees."
        except (TypeError, ValueError):
            return None, "Price must be a whole number or blank."
    return {
        "name": name,
        "category": category,
        "description": description.strip(),
        "price": price,
        "veg": json_bool(payload.get("veg")),
        "image": image,
        "signature": json_bool(payload.get("signature")),
        "sample": json_bool(payload.get("sample")),
    }, None


def menu_rows():
    db = get_supabase()
    rows = db.table("menu_items").select("*").order("id").execute().data or []
    if not rows:
        seed = json.loads(SEED_MENU.read_text(encoding="utf-8")) if SEED_MENU.is_file() else []
        if seed:
            for item in seed:
                item.pop("id", None)
            db.table("menu_items").insert(seed).execute()
            rows = db.table("menu_items").select("*").order("id").execute().data or []
    return rows


def create_app() -> Flask:
    load_local_env()
    app = Flask(__name__, static_folder=str(DIST_DIR / "assets"), static_url_path="/assets")
    app.config.update(
        ADMIN_PASSWORD=os.environ.get("ADMIN_PASSWORD", ""),
        SUPABASE_URL=os.environ.get("SUPABASE_URL", ""),
        SUPABASE_SERVICE_ROLE_KEY=os.environ.get("SUPABASE_SERVICE_ROLE_KEY", ""),
        MAX_CONTENT_LENGTH=32 * 1024,
    )

    @app.after_request
    def security_headers(response):
        response.headers.setdefault("X-Content-Type-Options", "nosniff")
        response.headers.setdefault("X-Frame-Options", "DENY")
        response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
        return response

    @app.get("/api/health")
    def health():
        configured = bool(app.config["SUPABASE_URL"] and app.config["SUPABASE_SERVICE_ROLE_KEY"])
        return jsonify(status="ok", service="Hotel Food Inn API", database="supabase" if configured else "not_configured")

    @app.get("/api/menu")
    @db_required
    def public_menu():
        return jsonify(items=menu_rows())

    @app.post("/api/reservations")
    @db_required
    def create_reservation():
        payload = request.get_json(silent=True) or {}
        name, error = clean_text(payload, "name", "Your name", 2, 80)
        if error:
            return jsonify(error=error), 400
        phone = payload.get("phone", "")
        if not isinstance(phone, str) or not validate_phone(phone):
            return jsonify(error="Enter a valid 10-digit Indian mobile number."), 400
        requested_date = payload.get("date", "")
        try:
            requested_date_value = date.fromisoformat(requested_date)
            if requested_date_value < date.today():
                raise ValueError
        except (TypeError, ValueError):
            return jsonify(error="Choose today or a later date."), 400
        reservation_time = payload.get("time", "")
        if not isinstance(reservation_time, str) or not re.fullmatch(r"\d{2}:\d{2}", reservation_time):
            return jsonify(error="Choose a valid reservation time."), 400
        try:
            guests = int(payload.get("guests", 0))
        except (TypeError, ValueError):
            guests = 0
        if not 1 <= guests <= 20:
            return jsonify(error="Guests must be between 1 and 20."), 400
        notes = payload.get("notes", "")
        if not isinstance(notes, str) or len(notes.strip()) > 1000:
            return jsonify(error="Special requests must be 1000 characters or fewer."), 400
        result = get_supabase().table("enquiries").insert({
            "kind": "reservation", "created_at": datetime.now(timezone.utc).isoformat(),
            "name": name, "phone": phone.strip(), "reservation_date": requested_date,
            "reservation_time": reservation_time, "guests": guests, "notes": notes.strip(),
        }).execute()
        return jsonify(message="Reservation enquiry saved.", id=result.data[0]["id"]), 201

    @app.post("/api/contact")
    @db_required
    def create_contact():
        payload = request.get_json(silent=True) or {}
        name, error = clean_text(payload, "name", "Your name", 2, 80)
        if error:
            return jsonify(error=error), 400
        phone = payload.get("phone", "")
        if not isinstance(phone, str) or not validate_phone(phone):
            return jsonify(error="Enter a valid 10-digit Indian mobile number."), 400
        email = payload.get("email", "")
        if not isinstance(email, str) or len(email) > 254:
            return jsonify(error="Enter a valid email address."), 400
        email = email.strip()
        if email and not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", email):
            return jsonify(error="Enter a valid email address."), 400
        message, error = clean_text(payload, "message", "Message", 5, 3000)
        if error:
            return jsonify(error=error), 400
        result = get_supabase().table("enquiries").insert({
            "kind": "contact", "created_at": datetime.now(timezone.utc).isoformat(),
            "name": name, "phone": phone.strip(), "email": email, "message": message,
        }).execute()
        return jsonify(message="Contact enquiry saved.", id=result.data[0]["id"]), 201

    @app.route("/api/admin/menu", methods=["GET", "POST"])
    @admin_required
    @db_required
    def admin_menu():
        if request.method == "GET":
            return jsonify(items=menu_rows())
        item, error = menu_payload(request.get_json(silent=True))
        if error:
            return jsonify(error=error), 400
        rows = get_supabase().table("menu_items").insert(item).execute().data or []
        return jsonify(item=rows[0]), 201

    @app.route("/api/admin/menu/<int:item_id>", methods=["PUT", "DELETE"])
    @admin_required
    @db_required
    def admin_menu_item(item_id: int):
        db = get_supabase()
        if request.method == "DELETE":
            rows = db.table("menu_items").delete().eq("id", item_id).execute().data or []
            if not rows:
                return jsonify(error="Menu item not found."), 404
            return jsonify(message="Menu item deleted.")
        item, error = menu_payload(request.get_json(silent=True))
        if error:
            return jsonify(error=error), 400
        rows = db.table("menu_items").update(item).eq("id", item_id).execute().data or []
        if not rows:
            return jsonify(error="Menu item not found."), 404
        return jsonify(item=rows[0])

    @app.get("/api/admin/enquiries")
    @admin_required
    @db_required
    def admin_enquiries():
        rows = get_supabase().table("enquiries").select("*").order("created_at", desc=True).order("id", desc=True).execute().data or []
        return jsonify(enquiries=rows)

    @app.patch("/api/admin/enquiries/<int:enquiry_id>")
    @admin_required
    @db_required
    def update_enquiry(enquiry_id: int):
        payload = request.get_json(silent=True) or {}
        status = payload.get("status")
        if status not in {"new", "in_progress", "resolved"}:
            return jsonify(error="Status must be new, in_progress, or resolved."), 400
        rows = get_supabase().table("enquiries").update({"status": status}).eq("id", enquiry_id).execute().data or []
        if not rows:
            return jsonify(error="Enquiry not found."), 404
        return jsonify(message="Enquiry status updated.")

    @app.get("/", defaults={"path": ""})
    @app.get("/<path:path>")
    def serve_frontend(path: str):
        if path.startswith("api/"):
            return jsonify(error="API endpoint not found."), 404
        if DIST_DIR.is_dir():
            requested = DIST_DIR / path
            if path and requested.is_file() and DIST_DIR in requested.resolve().parents:
                return send_from_directory(DIST_DIR, path)
            return send_from_directory(DIST_DIR, "index.html")
        return jsonify(message="Frontend build not found. Run npm run build, or use the Vite dev server on port 5173."), 404

    return app


app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5000")), debug=False)
