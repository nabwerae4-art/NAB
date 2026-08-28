# ZUBI Online — Live Multi-Tenant Deployment

This package contains the ZUBI React/Vite frontend and Express/Prisma/PostgreSQL backend.

## Architecture
- **Netlify:** frontend
- **Render:** backend API + PostgreSQL
- **GitHub:** source repository

> Netlify hosts the frontend only. The backend must also be deployed to Render (or another Node/PostgreSQL host).

## Super Admin
Select **Super Admin** on the login screen and click **Enter Super Admin**. No username, Login ID, or password is required.

After entering the Super Admin panel you can:
1. Register a school.
2. Create the School Admin username and password at the same time.
3. Receive the school's login link.
4. Copy/send the credentials and link to the School Admin.
5. Block or unblock a school.
6. Delete a school.

The school link is generated from the Netlify origin that made the registration request, so it normally requires no extra public-URL setting.

## Render backend
Use the repository root with `render.yaml`, or create a Render Web Service manually:
- Root directory: `backend`
- Build: `npm install && npm run prisma:generate`
- Pre-deploy: `npx prisma db push --accept-data-loss && npm run prisma:seed`
- Start: `npm start`
- Health check: `/api/health`

Required environment variables:
- `DATABASE_URL`
- `JWT_SECRET` (long random secret)
- `CORS_ORIGIN` = exact Netlify URL
- `NODE_ENV=production`

The seed uses `SUPER_ADMIN_LOGIN_ID=36641178@#` only as the internal Super Admin record identifier. The login screen does not ask for it.

## Netlify frontend
- Base directory: `frontend`
- Build command: `npm run build`
- Publish directory: `dist`
- Environment variable: `VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com/api`

If `VITE_API_URL` is missing on a deployed Netlify site, the login screen now displays a clear configuration error instead of silently trying `localhost`.

## School Admin
The Super Admin creates the School Admin account during school registration. The School Admin then opens the supplied school link and signs in with the supplied username/password. All school data is isolated by the authenticated school ID.

## Important deployment order
1. Deploy Render backend and PostgreSQL.
2. Copy the Render API URL.
3. Set Netlify `VITE_API_URL` to the Render API `/api` URL.
4. Set Render `CORS_ORIGIN` to the Netlify site URL.
5. Redeploy both if either environment variable was changed.
6. Open the Netlify site and test **Super Admin → Enter Super Admin**.
