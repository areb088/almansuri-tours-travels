# Al Mansuri Hind Tours and Travels — Backend (Django + DRF + JWT + Cloudinary)

This is the real production backend for the `/frontend` site. The front-end's
`assets/js/data.js` mocks this exact API shape with `localStorage` so the site
is fully demo-able without a server — point it at this API and it becomes live.

## 1. Setup

```bash
python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env              # fill in your real values
```

You need:
- A **PostgreSQL** database (or swap the `DATABASES` block in `settings.py` for SQLite while developing).
- A free **Cloudinary** account (cloudinary.com) for image/video storage — copy the Cloud Name, API Key and API Secret into `.env`.

```bash
python manage.py migrate
python manage.py createsuperuser      # this becomes your Admin Panel login
python manage.py runserver
```

The API is now live at `http://127.0.0.1:8000/api/`.

## 2. Connecting the frontend

In `frontend/assets/js/data.js`, the `AM` object currently reads/writes
`localStorage`. To go live, replace those methods with `fetch()` calls to the
endpoints below (same shapes, so the rest of the site's JS needs no changes).
Store the JWT `access` token from login in `sessionStorage` and send it as
`Authorization: Bearer <token>` on admin requests.

## 3. Authentication

`POST /api/auth/login/` — `{ "username": "...", "password": "..." }`
→ `{ "access": "...", "refresh": "...", "user": {...} }` (only for staff users)

`POST /api/auth/refresh/` — `{ "refresh": "..." }` → new `access` token.

This is what `admin-login.html` calls instead of the mock `AM.login()`.

## 4. API Reference

| Resource | Endpoint | Public | Staff (JWT) |
|---|---|---|---|
| Packages | `/api/packages/` | GET (list/detail) | GET/POST/PUT/DELETE |
| Hotel image library | `/api/hotel-images/` | GET | GET/POST/DELETE |
| Gallery | `/api/gallery/` | GET | GET/POST/DELETE |
| Reviews | `/api/reviews/` | GET (published only) | GET/POST/PUT/DELETE |
| Bookings | `/api/bookings/` | POST only (submit booking form) | GET/PUT/DELETE |
| Contact messages | `/api/messages/` | POST only (submit contact form) | GET/PUT/DELETE |
| Site settings | `/api/settings/` | GET | PUT |

All list endpoints support standard DRF pagination (`?page=`) and the
Packages endpoint supports `?type=umrah` / `?type=hajj` filtering.

Uploads (`image`, `hotel_makkah_image`, `hotel_madinah_image`, `file`, `photo`,
`video` fields) accept `multipart/form-data` and are automatically stored on
Cloudinary and served from Cloudinary's CDN — no local disk storage needed.

## 5. Django Admin

Anthropic/Al Mansuri staff can also manage everything from Django's own
built-in admin at `/admin/` (uses the same staff account) — useful as a
back-up interface alongside the custom `admin-dashboard.html` panel.

## 6. Deployment notes

- Set `DEBUG=False` and a real `DJANGO_SECRET_KEY` in production.
- Run `python manage.py collectstatic` — static files are served via WhiteNoise.
- Put the app behind Gunicorn + Nginx (or a platform like Render/Railway/Heroku).
- Point `ALLOWED_HOSTS` and `CORS_ALLOWED_ORIGINS` at your real domain(s).
- Rotate the Django secret key and Cloudinary API secret out of source control —
  they belong in your host's environment variables, not in `.env` committed to git.
