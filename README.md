# Alkemist — Premium Blogging Platform

A full-stack blogging platform built with Node.js, Express, MongoDB, and Vanilla JS.

## 🚀 Deploy to Railway (Recommended — Free)

### Step 1: MongoDB Atlas (Database)
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) → Free account
2. Create a free **M0 cluster** (takes ~2 min)
3. **Database Access** → Add user → username + password (save these)
4. **Network Access** → Add IP → `0.0.0.0/0` (allow all for deployment)
5. **Connect** → **Drivers** → Copy the connection string
   - Replace `<password>` with your actual password
   - Replace `myFirstDatabase` with `alkemist_blog`
   - Example: `mongodb+srv://youruser:yourpass@cluster0.xxxxx.mongodb.net/alkemist_blog?retryWrites=true&w=majority`

### Step 2: Deploy to Railway
1. Push code to GitHub (see below)
2. Go to [railway.app](https://railway.app) → Login with GitHub
3. **New Project** → **Deploy from GitHub repo** → Select your repo
4. Railway auto-detects Node.js → **Deploy**
5. Go to **Variables** tab → Add:
   ```
   MONGO_URI = mongodb+srv://youruser:yourpass@cluster0.xxxxx.mongodb.net/alkemist_blog?retryWrites=true&w=majority
   JWT_SECRET = any_long_random_string_here_64_chars_minimum
   NODE_ENV = production
   ```
6. **Generate Domain** → Your site is live! 🎉

---

## 🌐 Alternative: Deploy to Render (Free)

1. Push to GitHub
2. Go to [render.com](https://render.com) → New → **Web Service**
3. Connect your GitHub repo
4. Settings:
   - **Build Command**: `npm install`  
   - **Start Command**: `npm start`
5. **Environment Variables** → Add `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`
6. **Create Web Service** → Done!

---

## 📤 Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit - Alkemist Blog Platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/alkemist-blog.git
git push -u origin main
```

---

## 💻 Local Development

```bash
# 1. Install dependencies
cd server
npm install

# 2. Setup environment
# Create server/.env with:
# PORT=5000
# MONGO_URI=mongodb://localhost:27017/alkemist_blog
# JWT_SECRET=local_dev_secret_key

# 3. Start server
npm start          # production mode
npm run dev        # development mode (auto-reload)

# 4. Seed dummy blogs (optional)
npm run seed
```

Open: `http://localhost:5000`

---

## 🏗️ Tech Stack

| Layer | Tech |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JS |
| Animations | GSAP, Three.js |
| Backend | Node.js, Express 5 |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |

## 📁 Project Structure

```
alkemist-blog/
├── client/          # Frontend (served statically)
│   ├── index.html
│   ├── blogs.html
│   ├── blog-single.html
│   ├── dashboard.html
│   ├── categories.html
│   ├── login.html
│   ├── signup.html
│   ├── css/
│   └── js/
├── server/          # Backend
│   ├── server.js
│   ├── seed.js      # Dummy data seeder
│   ├── config/db.js
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   └── middlewares/
├── package.json
├── .gitignore
└── .env.example
```
