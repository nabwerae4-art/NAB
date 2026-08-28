# ZUBI Stage 6.2 — Live Deployment

## 1. GitHub
Push the repository contents to GitHub. Do not commit production `.env` files.

## 2. Render
Deploy the backend using `render.yaml`. Confirm `/api/health` responds successfully.

Required Render variables:
- `DATABASE_URL`
- `JWT_SECRET`
- `CORS_ORIGIN` (exact Netlify URL)
- `NODE_ENV=production`

## 3. Netlify
Deploy `frontend` with:
- Build: `npm run build`
- Publish: `dist`
- `VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com/api`

## 4. Super Admin test
1. Open the Netlify site.
2. Select **Super Admin**.
3. Click **Enter Super Admin**.
4. Confirm the Super Admin dashboard opens.
5. Register a test school.
6. Confirm the generated School Admin username, password and school link are displayed.
7. Open the school link and sign in as School Admin.

## 5. School isolation
Each school user's JWT contains its school ID. School data queries are scoped to that authenticated school ID.
