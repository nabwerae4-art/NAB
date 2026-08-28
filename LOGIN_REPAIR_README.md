# ZUBI Login Repair

## Super Admin
- Login type: **Super Admin**
- No password is required.
- Server-side login ID: `36641178@#`

## Render environment
The Blueprint now connects `DATABASE_URL` automatically to the Render PostgreSQL database and generates `JWT_SECRET`. Set:
- `CORS_ORIGIN` = your exact Netlify site URL, e.g. `https://your-site.netlify.app`
- `PUBLIC_APP_URL` = the same Netlify site URL

## Netlify environment
Set:
- `VITE_API_URL` = your exact Render API URL ending in `/api`, e.g. `https://zubi-api.onrender.com/api`

After changing Netlify variables, trigger a new deploy because Vite embeds `VITE_API_URL` during build.

## Health check
Open the Render service health endpoint:
`https://YOUR-RENDER-SERVICE.onrender.com/api/health`

It should return `ok: true` and `database: connected`.

## If login still fails
1. Check the Render logs for `Super Admin login failed`.
2. Confirm the Render database exists and is connected.
3. Confirm `JWT_SECRET` exists.
4. Confirm Netlify `VITE_API_URL` ends with `/api`.
5. Rebuild/redeploy Netlify after changing the environment variable.
6. Use a fresh browser tab or clear only the site's ZUBI session data if an old token is present.
