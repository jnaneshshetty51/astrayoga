# AstraYoga Deployment Guide (Production)

This guide provides instructions for taking your AstraYoga backend and web application live.

## 📋 Prerequisites
- A server (VPS) or PaaS account (Railway/Render).
- A PostgreSQL database (e.g., Supabase, Neon).
- Node.js 20+ installed on the server.
- PM2 installed globally: `npm install -g pm2`

---

## 🚀 Option 1: VPS Deployment (Recommended for full control)

### 1. Preparation
Clone your repository to the server and navigate to the project root.

### 2. Environment Variables
Copy the templates and fill in the production values:
```bash
cp backend/.env.example backend/.env
cp apps/web/.env.example apps/web/.env
```
> [!IMPORTANT]
> Ensure `DATABASE_URL`, `JWT_SECRET`, and `CORS_ORIGIN` are set correctly in `backend/.env`.

### 3. Build & Run
Run the deployment script:
```bash
chmod +x infra/scripts/deploy.sh
./infra/scripts/deploy.sh production
```

### 4. Process Management (PM2)
Start the services to keep them running in the background:

**Backend:**
```bash
pm2 start backend/dist/index.js --name astrayoga-api
```

**Frontend:**
```bash
# Since we use 'standalone' output, run the server.js
pm2 start apps/web/.next/standalone/server.js --name astrayoga-web -- -p 3000
```

---

## ☁️ Option 2: PaaS Deployment (Railway / Render)

### backend
1. Connect your GitHub repository.
2. Set the root directory to `backend`.
3. Set the **Build Command**: `npm install && npm run build`
4. Set the **Start Command**: `npm start`
5. Add all variables from `backend/.env.example`.

### apps/web
1. Connect your GitHub repository.
2. Set the root directory to `apps/web`.
3. Set the **Build Command**: `npm install && npm run build`
4. Set the **Start Command**: `npm start`
5. Add `NEXT_PUBLIC_API_URL` pointing to your live backend API.

---

## 🔒 Security Checklist
- [ ] Use HTTPS (via Nginx or Cloudflare).
- [ ] Ensure `CORS_ORIGIN` is restricted to your web app's domain.
- [ ] Set `NODE_ENV=production`.
- [ ] Change all default passwords (`POSTGRES_PASSWORD`, etc).
- [ ] Set up a firewall (UFW) to only allow ports 80, 443, and 22.

---

## 🛠️ Common Commands
- **View Logs**: `pm2 logs astrayoga-api`
- **Restart**: `pm2 restart all`
- **Database Migration**: `cd backend && npx prisma migrate deploy`
