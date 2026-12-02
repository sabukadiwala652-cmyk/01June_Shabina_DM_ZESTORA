# ZESTORA — Artisanal Fruit Treats & Beverages (Next.js)

ZESTORA is a demonstration e-commerce web application built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **Zustand** (`localStorage` persistence for shopping cart and demo order/enquiry state), plus a server-protected `/admin` studio.

## Local Development

1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Copy `.env.example` to `.env.local` and configure your server-side admin credentials:
   ```env
   ADMIN_EMAIL=your-admin-email@example.com
   ADMIN_PASSWORD=your-strong-admin-password
   ADMIN_SESSION_SECRET=replace-with-a-long-random-secret-string
   ```
3. Run the development server:
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Push to GitHub

From the `zestora` folder:

```bash
git init
git add .
git commit -m "Initial commit: ZESTORA storefront, legal pages, and secured admin panel"
git branch -M main
git remote add origin https://github.com/sabukadiwala652-cmyk/01June_Shabina_DM_ZESTORA.git
git push -u origin main
```

## Deploy on Render

This repository includes a [`render.yaml`](./render.yaml) Blueprint for a Node **Web Service**:

1. Sign in to [Render](https://dashboard.render.com/) and click **New + → Blueprint** (or **Web Service**).
2. Connect your GitHub repository: `sabukadiwala652-cmyk/01June_Shabina_DM_ZESTORA`.
3. Render will automatically detect `render.yaml`:
   - **Build Command:** `pnpm install --frozen-lockfile && pnpm build`
   - **Start Command:** `pnpm start`
4. Set the required environment variables in Render (`ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` — auto-generated if using Blueprint).
5. Deploy! Your live Render URL will serve both the public storefront and the server-protected `/admin` login & dashboard.
