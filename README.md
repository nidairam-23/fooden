# Hotel Food Inn Kebabs

Restaurant landing page for Hotel Food Inn Kebabs in Tumkur, built with React/Vite and a Flask API backed by Supabase Postgres.

## Start locally

1. Create a Supabase project, open **SQL Editor**, and run [`backend/supabase_schema.sql`](backend/supabase_schema.sql).
2. Copy `.env.example` to `.env` and set `ADMIN_PASSWORD`, `SUPABASE_URL`, and the backend-only `SUPABASE_SERVICE_ROLE_KEY`. Never put the service key in frontend code or commit it.
3. Install packages:

   ```powershell
   pip install -r requirements.txt
   npm install
   ```

4. Start Flask in one terminal: `python backend/app.py`
5. Start Vite in another terminal: `npm run dev`

Open the Vite URL printed in the terminal and use `/admin` for staff tools. Vite forwards `/api` calls to Flask on port 5000. On the first successful menu request, Flask seeds an empty Supabase `menu_items` table from `backend/data/menu.json`.

## Backend and Supabase

The SQL setup creates `menu_items` and `enquiries`, enables row-level security, and grants access to the server-side service role. The browser communicates with Flask; Supabase credentials remain on the backend. Enquiries contain customer contact details, so restrict dashboard access and delete records when no longer needed.

The menu follows dishes publicly listed for Hotel Food Inn Kebabs. Prices are left blank until the restaurant confirms current rates. The listings can change, so confirm availability and rates with the restaurant.

## Production

Vercel serves the Vite build from `dist/` (configured in `vercel.json`) and routes `/api/*` requests to the Flask serverless function in `api/index.py` (`backend/app.py`). Make sure Vercel's **Root Directory** is left blank (pointing to the repository root).

In Vercel (**Project Settings -> Environment Variables**), set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `ADMIN_PASSWORD` as server-side environment variables for Production (and Preview if needed). Run [`backend/supabase_schema.sql`](backend/supabase_schema.sql) in the Supabase SQL Editor before using menu, reservation, contact, or admin API routes. Never add the service role key to a `VITE_` variable. After deploying, visit `/api/health?check=db` to verify the Supabase connection.

For a separate Linux backend host instead, run `npm run build` and start Flask with `gunicorn --bind 0.0.0.0:$PORT backend.app:app`; configure the same environment variables in that host's secret settings (and set `CORS_ORIGIN` plus frontend `VITE_API_URL` if hosting the frontend on a different domain).

## Main files

- Business details: `src/data/siteConfig.js`
- Frontend fallback menu: `src/data/menuData.js`
- Supabase seed data: `backend/data/menu.json`
- Supabase schema: `backend/supabase_schema.sql`
- API and dashboard: `backend/app.py`, `src/pages/Admin.jsx`
- Landing page and dish animations: `src/styles/global.css`, `src/components/MenuCard.jsx`
