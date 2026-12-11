from pathlib import Path
import shutil


ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
PUBLIC = ROOT / "public"

if not (DIST / "index.html").is_file():
    raise SystemExit("Vite build is missing. Run npm run build before preparing Vercel files.")

shutil.copy2(DIST / "index.html", PUBLIC / "index.html")
shutil.copytree(DIST / "assets", PUBLIC / "assets", dirs_exist_ok=True)
print("Copied the Vite build to Vercel's public asset directory.")
