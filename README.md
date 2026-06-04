<<<<<<< HEAD
# 🌐 SocialPlanet — Mini Social Post App

A full-stack social posting application built with **React.js**, **Node.js + Express**, and **MongoDB Atlas**.

> Built for the 3W Full Stack Internship Assignment — Task 1.

---

## ✨ Features

- **Account Creation** — Signup and login with email/password, JWT authentication
- **Create Post** — Text, image, or both (either one is sufficient)
- **Public Feed** — All posts visible with infinite scroll pagination
- **Like / Unlike** — Toggle likes with instant UI update; shows who liked
- **Comments** — Add comments, see all comments per post
- **Delete Post** — Post owners can delete their own posts
- **Responsive UI** — Mobile-friendly layout with Material UI

---

## 🗂 Project Structure

```
socialapp/
├── backend/                    # Node.js + Express API
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js         # Users collection
│   │   │   └── Post.js         # Posts collection
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── postController.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   └── posts.js
│   │   ├── middleware/
│   │   │   ├── auth.js         # JWT protect middleware
│   │   │   └── upload.js       # Multer image upload
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── frontend/                   # React.js app
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── CreatePost.js
│   │   │   ├── PostCard.js
│   │   │   └── LoadingScreen.js
│   │   ├── pages/
│   │   │   ├── FeedPage.js
│   │   │   ├── LoginPage.js
│   │   │   └── SignupPage.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── vercel.json
│   └── package.json
│
├── render.yaml
├── .gitignore
└── README.md
```

---

## 🗄 MongoDB Collections

Only **two collections** are used:

| Collection | Description |
|------------|-------------|
| `users`    | User accounts (username, email, hashed password) |
| `posts`    | Posts with text, image, likes array, and embedded comments |

---

## 🚀 Local Development Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)
- Git

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/socialapp.git
cd socialapp
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` from example:

```bash
cp .env.example .env
```

Edit `.env`:
```env
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/socialapp
JWT_SECRET=your_super_secret_key_here
PORT=5000
CLIENT_URL=http://localhost:3000
```

Start backend:
```bash
npm run dev    # Development (with nodemon)
npm start      # Production
```

Backend runs at: `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env`:
```env
REACT_APP_API_URL=http://localhost:5000
```

Start frontend:
```bash
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/signup` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login, get JWT |
| GET | `/api/auth/me` | Private | Get current user |

### Posts
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/posts?page=1&limit=10` | Public | Get paginated feed |
| GET | `/api/posts/:id` | Public | Get single post |
| POST | `/api/posts` | Private | Create post (multipart/form-data) |
| PUT | `/api/posts/:id/like` | Private | Toggle like/unlike |
| POST | `/api/posts/:id/comment` | Private | Add comment |
| DELETE | `/api/posts/:id` | Private | Delete own post |

---

## 🌍 Deployment

### Step 1 — MongoDB Atlas
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a database user with read/write access
3. Whitelist all IPs: `0.0.0.0/0`
4. Copy your connection string

---

### Step 2 — Backend on Render
1. Push code to GitHub (ensure separate `frontend/` and `backend/` folders)
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo
4. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add Environment Variables:
   - `MONGODB_URI` → your Atlas URI
   - `JWT_SECRET` → random secret string
   - `CLIENT_URL` → your Vercel frontend URL (add after Step 3)
6. Deploy! Copy the Render URL (e.g., `https://socialapp-api.onrender.com`)

---

### Step 3 — Frontend on Vercel
1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo
3. Settings:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Create React App
4. Add Environment Variable:
   - `REACT_APP_API_URL` → your Render backend URL
5. Deploy!

---

### Step 4 — Update CORS
Go back to Render → your backend → Environment Variables → update `CLIENT_URL` to your Vercel URL.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React.js 18, React Router v6 |
| UI Library | Material UI (MUI) v5 |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Mongoose ODM) |
| Auth | JWT (jsonwebtoken), bcryptjs |
| File Upload | Multer (local) |
| Validation | express-validator |
| Notifications | react-toastify |
| Hosting - FE | Vercel |
| Hosting - BE | Render |

---

## 🏆 Bonus Features Implemented

- ✅ Infinite scroll pagination (IntersectionObserver API)
- ✅ Instant like/comment UI updates (no full page reload)
- ✅ Post ownership — only owners see delete button
- ✅ JWT auto-refresh / 401 auto-logout
- ✅ Image preview before posting
- ✅ Character counter for posts
- ✅ Tooltip on likes showing who liked
- ✅ Reusable components with clean separation
- ✅ Code comments throughout
- ✅ Responsive mobile layout

---

## 📬 Contact

For issues: hr@triplewsols.com
=======
# SocialPlanet
>>>>>>> 659a792c6e8ffa93e9381c38a455b6a0d57ec8a2
