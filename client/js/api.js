const API_URL = '/api'; // relative — works locally AND after deployment

// Fetch Blogs
async function fetchBlogs() {
    try {
        // Mock data fallback if server is not running
        let blogs = [
            {
                title: "The Future of Web Development in 2026",
                excerpt: "Explore the latest trends, from AI-assisted coding to purely functional architectures...",
                slug: "future-of-web-dev",
                createdAt: new Date().toISOString()
            },
            {
                title: "Mastering Three.js for Performance",
                excerpt: "Learn how to build stunning 3D experiences without melting your users' GPUs...",
                slug: "mastering-threejs",
                createdAt: new Date().toISOString()
            },
            {
                title: "Minimalism in UI Design",
                excerpt: "Why less is more, and how to achieve a premium feel with whitespace and typography...",
                slug: "minimalism-ui",
                createdAt: new Date().toISOString()
            }
        ];

        try {
            const response = await fetch(`${API_URL}/blogs`);
            if (response.ok) {
                const data = await response.json();
                if (data.blogs && data.blogs.length > 0) {
                    blogs = data.blogs;
                }
            }
        } catch (e) {
            console.log("Backend not reachable, using mock data for preview.");
        }

        renderBlogs(blogs);
    } catch (error) {
        console.error('Error fetching blogs:', error);
    }
}

function renderBlogs(blogs) {
    const container = document.getElementById('blogs-container');
    if (!container) return;

    container.innerHTML = '';
    
    blogs.forEach((blog, index) => {
        const date = new Date(blog.createdAt).toLocaleDateString();
        const delay = index * 0.1; // Stagger effect

        const card = document.createElement('div');
        card.className = 'blog-card';
        card.innerHTML = `
            <h3>${blog.title}</h3>
            <p>${blog.excerpt}</p>
            <div style="margin-top: 1rem; font-size: 0.8rem; opacity: 0.6;">
                <span>${date}</span>
            </div>
        `;
        
        // Add click listener
        card.addEventListener('click', () => {
            window.location.href = `blog-single.html?slug=${blog.slug}`;
        });

        container.appendChild(card);
        
        // Setup GSAP animation for the card
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.fromTo(card,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    delay: delay,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 90%'
                    }
                }
            );
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    fetchBlogs();
});
