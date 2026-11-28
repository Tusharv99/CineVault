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

