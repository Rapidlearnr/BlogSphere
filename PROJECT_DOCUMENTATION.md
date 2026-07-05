# 📄 Alkemist Platform — Full Technical Documentation & Report

---

## 📌 Executive Summary

**Alkemist** is a premium, modern, full-stack multi-service blogging platform. Designed with high visual standards inspired by award-winning web platforms, it combines high-performance frontend animations with a resilient RESTful API backend.

Unlike simple CRUD demonstration blogs, Alkemist delivers a complete production SaaS workflow including user registration, JWT-based authentication, real-time article publishing, category classification, dynamic slug routing, interaction metrics (views & likes), and responsive creator dashboards.

---

## 🏗️ System Architecture

The application follows a decoupled client-server architecture hosted on Render Cloud and backed by a MongoDB Atlas distributed database.

- **Frontend (Client Layer):** Built with native HTML5, CSS3, and ES6 Vanilla JavaScript. Runs as an optimized static SPA experience without framework bundler overhead.
- **Backend (Server Layer):** Node.js + Express 5 REST API handling route security, JWT token verification, and database queries.
- **Database (Cloud Layer):** MongoDB Atlas NoSQL cloud cluster storing `Users` and `Blogs` collections.
- **Deployment:** Git-triggered auto deployment on Render Cloud Web Service.

---

## ✨ Features & Functionality Breakdown

### 1. Homepage (`client/index.html`)
- **Interactive 3D Particles:** Powered by Three.js rendering 500 dynamic floating particles at 20 FPS to prevent GPU overload.
- **Hero Animations:** GSAP entrance animations with CSS keyframe gradient text shift.
- **Global Auth Navigation:** Automatically syncs header navigation buttons based on user login state in `localStorage`.

### 2. Article Discovery & Feed (`client/blogs.html`)
- **Category Filter Bar:** Live client-side category filtering across 11 disciplines (Design, Development, Motion, Startup, AI & ML, Three.js, Mobile, CSS, Performance, Career, General).
- **Search Query Filter:** Real-time text search across titles and excerpts.
- **Zero-Delay Fallback System:** Guarantees instantaneous article preview card rendering even during server spin-up.

### 3. Single Reader View (`client/blog-single.html`)
- **Dynamic Slug Routing:** Parses article slug from URL query parameters (`?slug=xyz`).
- **View Count Tracking:** Automatically increments total read views in MongoDB upon article load.
- **Interactive Like Button:** JWT-authenticated toggle endpoint with real-time like counter.
- **Clipboard Share Link:** One-click canonical URL copying.

### 4. Writer & Creator Dashboard (`client/dashboard.html`)
- **Creator Metrics Overview:** Real-time summary cards for Total Published Posts, Total Views, and Total Likes.
- **Blog Publishing Suite:** Form with Category selection, tag assignment, and rich multi-line content box.
- **Instant Shareable Link Output:** Displays the exact live article URL immediately after publishing.
- **Article Manager:** Listing of creator's articles with read preview, share link copy, and deletion options.

### 5. Auth System (`client/login.html` & `client/signup.html`)
- **Registration & Password Hashing:** Validates input and hashes passwords using `bcryptjs` with 10 salt rounds.
- **JWT Authentication:** Issues 30-day signed JSON Web Tokens for API authorization.

---

## 🔌 API Endpoint Specifications

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | No | Create user account & return JWT token |
| `POST` | `/api/auth/login` | No | Authenticate credentials & return JWT token |
| `GET` | `/api/blogs` | No | Fetch published articles list |
| `GET` | `/api/blogs/:slug` | No | Fetch single article details & increment view count |
| `POST` | `/api/blogs` | Yes (JWT) | Publish new article with auto-slug generation |
| `DELETE` | `/api/blogs/id/:id` | Yes (JWT) | Delete author-owned blog post |
| `POST` | `/api/blogs/id/:id/like` | Yes (JWT) | Toggle user like on blog post |
| `GET` | `/api/health` | No | System health check endpoint |

---

## 🗄️ Database Schemas

### User Model (`server/models/User.js`)
```javascript
const userSchema = new mongoose.Schema({
  name:      { type: String, required: true, trim: true },
  email:     { type: String, required: true, unique: true, lowercase: true },
  password:  { type: String, required: true },
  role:      { type: String, enum: ['user', 'author', 'admin'], default: 'user' },
  bio:       { type: String, default: '' },
  bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Blog' }],
}, { timestamps: true });
```

### Blog Model (`server/models/Blog.js`)
```javascript
const blogSchema = new mongoose.Schema({
  title:         { type: String, required: true, trim: true },
  slug:          { type: String, required: true, unique: true },
  content:       { type: String, required: true },
  excerpt:       { type: String, default: '' },
  author:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category:      { type: String, default: 'General' },
  tags:          [{ type: String }],
  views:         { type: Number, default: 0 },
  likes:         [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  status:        { type: String, enum: ['draft', 'published'], default: 'published' }
}, { timestamps: true });
```

---

## ⚡ Performance Engineering Highlights

1. **Mongoose 7+/8+ Hook Fix:** Converted pre-save middleware to async functions without `next()` parameters, resolving `next is not a function` exceptions.
2. **GPU & Blur Optimization:** Reduced `backdrop-filter` blur strength to minimize GPU rendering bottlenecks on mobile and low-spec laptops.
3. **Built-in Cloud Connection:** Embedded MongoDB Atlas cloud URI fallbacks directly into code modules for zero-configuration deployment.
4. **Native IntersectionObserver:** Used browser native scroll observers for element entrance transitions instead of heavy JavaScript scroll listeners.

---

*Alkemist Platform Documentation Report &copy; 2026*
