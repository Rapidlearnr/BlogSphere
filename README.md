# Alkemist — Modern Full-Stack Blogging Platform

> A modern full-stack blogging platform built with HTML, CSS, Vanilla JavaScript, Node.js, Express, MongoDB Atlas, and JWT authentication.

## Project Title
**Alkemist Platform** (BlogSphere) — A Modern, High-Performance Full-Stack Publishing & Blogging Platform.

---

## Project Description
**What the project does:**  
Alkemist is an interactive, full-stack blogging web application engineered for content creators, developers, and tech writers. It provides a fluid, responsive reading interface paired with a full-fledged creator suite that allows users to create, draft, publish, manage, and engage with technical and design articles.

**What problem it solves:**  
Traditional blogging platforms often suffer from bloated CMS architectures, sluggish page transitions, and disjointed user experiences. Alkemist eliminates this overhead by pairing a decoupled, lightweight Vanilla JS & Node.js/Express architecture with high-speed MongoDB Atlas cloud database operations. It solves the friction in modern publishing by delivering instantaneous client-side navigation, interactive 3D visual environments, zero-delay fallback feeds, and seamless JWT-secured session management without unnecessary framework baggage.

---

## System Architecture

```
                ┌─────────────────┐
                │     Browser     │
                │ HTML/CSS/JS     │
                └────────┬────────┘
                         │
                    REST API
                         │
                ┌────────▼────────┐
                │ Node.js/Express │
                │   Backend API   │
                └────────┬────────┘
                         │
                     Mongoose
                         │
                ┌────────▼────────┐
                │  MongoDB Atlas  │
                │     Database    │
                └─────────────────┘
```

---

## Deployment

The application is deployed using **Render**.

### Architecture:
```
Browser
   ↓
Render Web Service
   ↓
Node.js + Express
   ↓
MongoDB Atlas
```

The Express server serves the frontend static files directly from the `client/` directory while simultaneously hosting and providing the REST API (`/api/auth/*` and `/api/blogs/*`).

---

## Database

The application uses **MongoDB Atlas** as its cloud database.

MongoDB is accessed through **Mongoose ODM**. The connection string is stored securely in the `MONGO_URI` environment variable and is not hard-coded into the application.

### Main Models:
- **`User`** (`server/models/User.js`): Manages registered creators and readers with hashed passwords (`bcryptjs`), user roles, bios, and bookmarked article references.
- **`Blog`** (`server/models/Blog.js`): Manages article data including title, auto-generated unique slug, content, excerpt, category, tags, view count, author reference (`User`), likes array (`User` ObjectIds), and publication status.

---

## Features
- **Interactive 3D Hero & Visual Physics:** Built-in Three.js particle canvas with dynamic floating particles and GSAP-driven entrance animations.
- **Dynamic Article Management:** Full CRUD capabilities enabling authors to create, edit, view, and delete articles with custom categories and tag classification.
- **Automatic Slug Routing:** Auto-generated clean URL slugs for SEO-friendly article sharing and reading.
- **Creator Dashboard & Analytics:** Real-time author metrics tracking total published posts, cumulative article views, and live reader like counts.
- **Secure Authentication & Authorization:** Robust user registration and login powered by `bcryptjs` password hashing (10 salt rounds) and signed JSON Web Tokens (JWT).
- **Instant Search & Category Filtering:** Instant search by keywords and filter tabs across 11 disciplines (AI & ML, Design, Development, Motion, Startup, etc.).
- **Real-Time Reader Engagement:** Dynamic like toggle mechanism, automatic reading view counter increments, and one-click clipboard link sharing.
- **Zero-Delay Fallback Engine:** Graceful offline and cold-start fallback data handling ensuring cards and feeds render immediately.

---

## Technologies Used
- **Frontend:** HTML5, CSS3, ES6+ Vanilla JavaScript
- **Animations & Graphics:** Three.js (3D Particle systems), GSAP (GreenSock Animation Platform), Lenis (Smooth scrolling), Splitting.js
- **Backend:** Node.js, Express.js 5
- **Database:** MongoDB Atlas (Cloud NoSQL Database)
- **ODM:** Mongoose
- **Authentication & Security:** JSON Web Tokens (JWT), Bcrypt.js, CORS
- **Deployment & Tooling:** Render Cloud, Git, GitHub, npm

---

## API Endpoints

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/health` | System health check & MongoDB connection status | No |
| `POST` | `/api/auth/register` | Register a new creator/user account | No |
| `POST` | `/api/auth/login` | Authenticate credentials & return JWT token | No |
| `GET` | `/api/auth/profile` | Retrieve logged-in user profile | Yes (JWT) |
| `PUT` | `/api/auth/profile` | Update logged-in user profile | Yes (JWT) |
| `GET` | `/api/blogs` | Get published blogs (supports `?page=`, `?keyword=`, `?category=`) | No |
| `GET` | `/api/blogs/categories` | Get distinct categories of published articles | No |
| `GET` | `/api/blogs/:slug` | Get single blog by slug & increment view count | No |
| `POST` | `/api/blogs` | Create and publish a new blog post | Yes (JWT) |
| `PUT` | `/api/blogs/id/:id` | Update an existing blog post | Yes (JWT - Author only) |
| `DELETE` | `/api/blogs/id/:id` | Delete blog post | Yes (JWT - Author/Admin) |
| `POST` | `/api/blogs/id/:id/like` | Toggle user like on a blog post | Yes (JWT) |

---

## Project Structure
```
alkemist-blog/
├── client/                      # Frontend static client application
│   ├── index.html               # Landing page with 3D particle hero
│   ├── blogs.html               # Article feed with category & search filters
│   ├── blog-single.html         # Single article reader view with like & view tracking
│   ├── dashboard.html           # Author dashboard with publishing suite & analytics
│   ├── categories.html          # Category discovery page
│   ├── authors.html             # Author profiles & directory
│   ├── bookmarks.html           # Saved reader bookmarks
│   ├── login.html               # User authentication login
│   ├── signup.html              # New user registration
│   ├── profile.html             # User profile settings
│   ├── search.html              # Search page
│   ├── 404.html                 # Custom 404 error page
│   ├── css/                     # Stylesheets (style.css, animations.css)
│   └── js/                      # Frontend scripts (main.js, api.js, animations.js, lib/)
├── server/                      # Node.js & Express REST API backend
│   ├── server.js                # Server entrypoint and static file serving
│   ├── seed.js                  # Database seeder with sample articles & authors
│   ├── config/
│   │   └── db.js                # MongoDB connection configuration
│   ├── controllers/             # Request controllers (authController.js, blogController.js)
│   ├── models/                  # Mongoose data schemas (User.js, Blog.js)
│   ├── middlewares/             # Custom middlewares (authMiddleware.js)
│   └── routes/                  # Express route handlers (authRoutes.js, blogRoutes.js)
├── .env.example                 # Example environment variables template
├── .gitignore                   # Git exclusion rules
├── package.json                 # Root project metadata & scripts
├── PROJECT_DOCUMENTATION.md     # Detailed technical specifications
├── PROJECT_REPORT.html          # Comprehensive technical project report
└── README.md                    # Project documentation & guide
```

---

## Installation / Setup
Follow these steps to run the project locally on your machine:

### 1. Prerequisites
Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16.0.0 or higher)
- [Git](https://git-scm.com/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account or local MongoDB instance

### 2. Clone the Repository
```bash
git clone https://github.com/Rapidlearnr/Alkemist_Blogging_Platform.git
cd Alkemist_Blogging_Platform
```

### 3. Install Dependencies
Navigate to the `server` directory and install all required packages:
```bash
cd server
npm install
```

### 4. Configure Environment Variables
Create a `.env` file in the `server/` directory (or use `.env.example` as a template):
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/alkemist_blog?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_here
NODE_ENV=development
```

### 5. Seed the Database (Optional)
To populate sample blogs, authors, and categories for immediate testing:
```bash
npm run seed
```

### 6. Start the Application
Start the backend server:
```bash
# For production mode:
npm start

# Or for development with auto-reload (nodemon):
npm run dev
```

The application will be running at: **`http://localhost:5000`**

---

## Usage
1. **Explore Articles:** Open `http://localhost:5000/blogs.html` to browse posts, search titles, or filter by category tags.
2. **Read & Engage:** Click any post card to open the article page. Read content, copy the shareable link, or click the like button to show appreciation.
3. **Register / Sign In:** Navigate to `login.html` or `signup.html` to register an author account.
4. **Publish Content:** Go to `dashboard.html` to open the creator workspace. Add a title, choose a category, input tags, write the body, and click **Publish Article**.
5. **Track Metrics:** View the analytics cards on your dashboard for immediate updates on total views and like counts.

---

## How It Works
1. **Client Request & Routing:** When a user accesses the site, Express serves static assets from the `client/` directory. Dynamic parameters (such as `?slug=...`) are parsed client-side via ES6 query params.
2. **API Interaction Layer:** The client-side API helper (`client/js/api.js`) handles asynchronous `fetch` calls to the RESTful backend endpoints (`/api/auth/*` and `/api/blogs/*`).
3. **Authentication Workflow:**
   - Registration/Login generates a signed JSON Web Token (JWT) on the backend using `jsonwebtoken`.
   - The token is stored in the browser's `localStorage` and dispatched in HTTP `Authorization: Bearer <token>` headers for protected actions (create blog, toggle like, delete post).
4. **Database Operations:**
   - Mongoose schemas (`Blog.js` and `User.js`) validate data types, structure relationships (e.g., author reference, likes array), and manage timestamps.
   - Slugs are programmatically generated and indexed for fast retrieval.
5. **View & Metric Engine:**
   - Opening an article triggers an atomic `$inc` operation on the blog's `views` count in MongoDB Atlas.
   - Like toggles verify user uniqueness by checking user IDs against the article's `likes` array.

---

## Future Improvements
- **Rich Text / Markdown Editor:** Integrate an interactive WYSIWYG or Markdown editor (e.g., Quill or EasyMDE) in the publishing suite.
- **Nested Comments & Community Threads:** Add threaded discussion sections allowing readers to post replies and comments under articles.
- **Social OAuth Integration:** Support one-click sign-in via Google, GitHub, and Twitter.
- **Dark/Light Theme Toggle:** Implement full custom CSS variable themes with persistent theme switching.
- **Automated CI/CD Pipeline:** Add GitHub Actions workflow for automated testing and deployment to cloud containers.
