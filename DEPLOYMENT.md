# ZUBI Deployment Guide

## Render
1. Create Render PostgreSQL.
2. Create the backend Web Service from this repository.
3. Root directory: `backend`.
4. Build command: `npm install && npm run prisma:generate`.
5. Pre-deploy command: `npx prisma db push --accept-data-loss && npm run prisma:seed`.
6. Start command: `npm start`.
7. Set `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN`, and `NODE_ENV=production`.
8. Set `CORS_ORIGIN` to the exact Netlify URL.

## Netlify
1. Create a site from the repository.
2. Base directory: `frontend`.
3. Build command: `npm run build`.
4. Publish directory: `dist`.
5. Set `VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com/api`.

## Super Admin workflow
- Open the Netlify URL.
- Select **Super Admin**.
- Click **Enter Super Admin**.
- No Super Admin username/password/Login ID is requested.
- Register each school and create its School Admin username/password.
- The system displays the credentials once and generates a school access link.

## School Admin workflow
- Open the generated school link.
- Select **School User**.
- Enter the username and password supplied by Super Admin.
- The authenticated JWT determines the school; browser-supplied school IDs are not trusted.
