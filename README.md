# CineVault

A Letterboxd-inspired MERN stack movie list web application built with **MongoDB**, **Express.js**, **React.js**, **Node.js**, and **Tailwind CSS**.

## Features

- **Landing Page**: Letterboxd-inspired dark cinema showcase explaining CineVault with an interactive film preview grid.
- **Authentication**: Register a new account (with unique `@username`) or sign in using JWT authentication.
- **Personal Dashboard**:
  - View **Recently Added Movies** and your complete movie vault.
  - Add movies with **Title**, **Image URL**, **Actor**, **Director**, **Release Year**, **Genre**, and **Description**.
  - Movie cards display **only the poster image with the title overlaid on top**; clicking any poster opens a full details modal.
  - Edit or delete your own logged movies.
- **Search Members & View Their Lists**:
  - Search other CineVault accounts by name or `@username`.
  - Open any member's profile to browse their movie list and click any movie poster to inspect full details.

## Setup Instructions

### 1. Configure MongoDB
Open `backend/.env` and paste your MongoDB connection string into `MONGO_URI=`:

```env
PORT=5500
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/cinevault
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5273
```

### 2. Install & Run Backend
```bash
cd backend
npm install
npm run dev
```

### 3. Install & Run Frontend
```bash
cd frontend
npm install
npm run dev
```

Then open `http://localhost:5273` in your browser.

---

## Deploying to Render (Backend) & Vercel (Frontend)

### 1. Deploy Backend on Render
You can deploy using the included [render.yaml](file:./render.yaml) Blueprint or manually create a **Web Service** on Render:
- **Root Directory**: `backend`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Health Check Path**: `/api/health`
- **Environment Variables**:
  - `NODE_ENV` = `production`
  - `MONGO_URI` = your MongoDB Atlas connection string
  - `JWT_SECRET` = strong random secret
  - `JWT_REFRESH_SECRET` = strong random secret (different from `JWT_SECRET`)
  - `JWT_ACCESS_EXPIRES_IN` = `15m`
  - `JWT_REFRESH_EXPIRES_IN` = `7d`
  - `CLIENT_URL` = your Vercel URL (e.g. `https://cinevault.vercel.app`, comma-separated if multiple)

### 2. Deploy Frontend on Vercel
Import the repository on Vercel and configure:
- **Root Directory**: `frontend`
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**:
  - `VITE_API_URL` = `https://<your-render-service>.onrender.com/api`

[frontend/vercel.json](file:./frontend/vercel.json) is included to handle client-side React Router paths on page refresh.

> After deploying Vercel, make sure `CLIENT_URL` on Render matches your exact Vercel URL (without trailing slash or comma-separated for multiple domains) so CORS and HTTP-only refresh cookies work cleanly.


