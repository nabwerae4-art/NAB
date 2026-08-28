# ZUBI Live Deployment

Deploy the frontend to Netlify and the backend/database to Render. Netlify cannot run the Express/Prisma API by itself.

### Netlify
- Base: `frontend`
- Build: `npm run build`
- Publish: `dist`
- `VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com/api`

### Render
- Root: `backend`
- Build: `npm install && npm run prisma:generate`
- Pre-deploy: `npx prisma db push --accept-data-loss && npm run prisma:seed`
- Start: `npm start`
- Set `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN`, `NODE_ENV=production`.

### Super Admin
Select **Super Admin** and click **Enter Super Admin**. No credential is entered. Super Admin then registers schools and creates the School Admin username/password.
