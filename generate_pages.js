const fs = require('fs');
const path = require('path');

const HEAD = (title) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;600;800&display=swap" rel="stylesheet">
    <!-- Local CSS -->
    <link rel="stylesheet" href="css/swiper.min.css"/>
    <link rel="stylesheet" href="css/splitting.css" />
    <link rel="stylesheet" href="css/splitting-cells.css" />
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/animations.css">
</head>
<body data-barba="wrapper">
    <!-- Three.js Background -->
    <canvas id="bg-canvas"></canvas>

    <!-- Floating Glass Pill Navbar -->
    <nav class="navbar">
        <div class="nav-container">
            <button class="btn-icon">☰</button>
            <ul class="nav-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="blogs.html">Blogs</a></li>
                <li><a href="categories.html">Categories</a></li>
                <li><a href="dashboard.html">Dashboard</a></li>
            </ul>
            <a href="index.html" class="logo">ALKEMIST.</a>
            <div class="nav-actions">
                <button id="theme-toggle" class="btn-icon">🌓</button>
                <a href="login.html" class="btn-primary">Login</a>
            </div>
        </div>
    </nav>

    <!-- Smooth Scroll Wrapper -->
    <div class="smooth-scroll-wrapper" id="smooth-wrapper">
        <main data-barba="container" data-barba-namespace="${title.replace(/\s+/g, '-').toLowerCase()}" id="smooth-content">
`;

const FOOT = `
            <!-- Premium Footer -->
            <footer class="footer section">
                <div class="container">
                    <div class="footer-grid">
                        <div class="footer-col">
                            <h2 class="logo">ALKEMIST.</h2>
                            <p>A premium platform for creators and thinkers.</p>
                        </div>
                        <div class="footer-col">
                            <h3>Explore</h3>
                            <ul>
                                <li><a href="index.html">Home</a></li>
                                <li><a href="blogs.html">Blogs</a></li>
                                <li><a href="dashboard.html">Dashboard</a></li>
                            </ul>
                        </div>
                    </div>
                    <div class="footer-bottom">
                        <p>&copy; 2026 Alkemist. All Rights Reserved.</p>
                    </div>
                </div>
            </footer>
        </main>
    </div>

    <!-- Local Scripts -->
    <script src="js/lib/gsap.min.js"></script>
    <script src="js/lib/ScrollTrigger.min.js"></script>
    <script src="js/lib/lenis.min.js"></script>
    <script src="js/lib/three.min.js"></script>
    <script src="js/lib/barba.umd.js"></script>
    <script src="js/lib/splitting.min.js"></script>
    <script src="js/lib/swiper.min.js"></script>
    
    <!-- Custom Logic -->
    <script src="js/api.js"></script>
    <script src="js/animations.js"></script>
    <script src="js/main.js"></script>
</body>
</html>`;

const pages = {
    'index.html': `
        <header class="hero section">
            <div class="container hero-content">
                <h1 class="hero-title" data-splitting>Discover <span class="gradient-text">Premium</span> Thoughts</h1>
                <p class="hero-subtitle">Immerse yourself in carefully crafted articles and ideas.</p>
                <a href="blogs.html" class="btn-primary large mt-2 magnetic-btn">Explore Articles</a>
            </div>
        </header>
        <section class="section">
            <div class="container">
                <h2 class="section-title" data-splitting>Trending Now</h2>
                <div class="blogs-grid" id="blogs-container">
                    <!-- Populated by api.js -->
                </div>
            </div>
        </section>
    `,
    'login.html': `
        <section class="hero section">
            <div class="container">
                <div class="auth-container">
                    <h2 class="mb-2 text-center" data-splitting>Welcome Back</h2>
                    <form>
                        <div class="form-group">
                            <label>Email Address</label>
                            <input type="email" class="form-input" placeholder="hello@alkemist.com">
                        </div>
                        <div class="form-group">
                            <label>Password</label>
                            <input type="password" class="form-input" placeholder="••••••••">
                        </div>
                        <button class="btn-primary" style="width: 100%; margin-top: 1rem;">Sign In</button>
                    </form>
                    <p class="mt-2 text-center" style="opacity:0.6; font-size:0.9rem;">Don't have an account? <a href="signup.html" style="color:var(--accent)">Sign up</a></p>
                </div>
            </div>
        </section>
    `,
    'dashboard.html': `
        <section class="hero section" style="min-height: auto; padding-top: 150px;">
            <div class="container">
                <h1 class="mb-2" data-splitting>Dashboard</h1>
                <div class="dashboard-layout">
                    <aside class="sidebar">
                        <ul class="sidebar-menu">
                            <li><a href="#" class="active">Overview</a></li>
                            <li><a href="#">My Blogs</a></li>
                            <li><a href="#">Drafts</a></li>
                            <li><a href="#">Settings</a></li>
                        </ul>
                    </aside>
                    <div class="dashboard-content">
                        <div class="blogs-grid">
                            <div class="blog-card" style="min-height: 150px;">
                                <h3>Total Views</h3>
                                <p style="font-size: 2rem; font-weight: 800;">12.4k</p>
                            </div>
                            <div class="blog-card" style="min-height: 150px;">
                                <h3>Published</h3>
                                <p style="font-size: 2rem; font-weight: 800;">34</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `,
    'blogs.html': `
        <section class="hero section" style="min-height: auto; padding-top: 150px;">
            <div class="container">
                <h1 class="section-title" data-splitting>All Articles</h1>
                <div class="blogs-grid" id="all-blogs-container">
                    <div class="blog-card">
                        <h3>Minimalism in UI</h3>
                        <p>Learn how space defines luxury...</p>
                        <div class="card-footer"><span>Oct 12, 2026</span><span>5 min read</span></div>
                    </div>
                    <div class="blog-card">
                        <h3>Three.js Performance</h3>
                        <p>Optimize your webgl contexts...</p>
                        <div class="card-footer"><span>Oct 10, 2026</span><span>8 min read</span></div>
                    </div>
                    <div class="blog-card">
                        <h3>The Art of Motion</h3>
                        <p>GSAP techniques for modern web...</p>
                        <div class="card-footer"><span>Oct 08, 2026</span><span>6 min read</span></div>
                    </div>
                </div>
            </div>
        </section>
    `,
    'blog-single.html': `
        <section class="section" style="padding-top: 150px;">
            <div class="container">
                <div class="blog-header">
                    <h1 data-splitting>The Art of Motion in Web Design</h1>
                    <div class="blog-meta">
                        <span>By Alex Doe</span>
                        <span>Oct 08, 2026</span>
                    </div>
                </div>
                <div class="blog-body">
                    <p>Animation is no longer an afterthought. It is a fundamental part of the user experience...</p>
                    <h2>Why Motion Matters</h2>
                    <p>When used correctly, motion guides the user's eye and provides critical context about state changes in your application. Too much motion, however, creates fatigue.</p>
                </div>
            </div>
        </section>
    `
};

// Generic template for unwritten pages
const genericPage = (title) => `
    <section class="hero section">
        <div class="container hero-content">
            <h1 class="hero-title" data-splitting>${title}</h1>
            <p class="hero-subtitle">Coming Soon</p>
        </div>
    </section>
`;

const allPages = [
    'index.html', 'login.html', 'dashboard.html', 'blogs.html', 'blog-single.html',
    'signup.html', 'categories.html', 'about.html', 'contact.html', 'search.html', 
    'bookmarks.html', 'profile.html', '404.html'
];

allPages.forEach(page => {
    let title = 'Alkemist - ' + page.replace('.html', '').toUpperCase();
    let content = pages[page] ? pages[page] : genericPage(title);
    fs.writeFileSync(path.join(__dirname, 'client', page), HEAD(title) + content + FOOT);
    console.log('Built', page);
});
