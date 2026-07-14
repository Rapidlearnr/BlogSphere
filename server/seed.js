/**
 * SEED SCRIPT — Run once to populate dummy blogs
 * Usage: node server/seed.js
 */
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const User   = require('./models/User');
const Blog   = require('./models/Blog');

const slugify = t => t.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');

const BLOGS = [
  {
    title: 'The Art of Minimalist UI Design',
    category: 'Design',
    tags: ['ui','minimalism','design'],
    content: `<h2>Why Less Is More</h2>
<p>Minimalism in UI design is not about removing elements — it's about removing <em>unnecessary</em> elements. Every pixel, color, and interaction should serve a purpose. The best interfaces feel effortless because every decision was deliberate.</p>
<h2>The Power of Whitespace</h2>
<p>Whitespace is a design element in its own right. It creates breathing room, establishes visual hierarchy, and guides the user's eye. A crowded interface creates anxiety; a spacious one invites exploration.</p>
<h2>Typography as Design</h2>
<p>When decoration is stripped away, typography becomes the hero. Font choice, size, weight, and spacing carry the entire visual weight of a minimalist design. Master typography and you'll rarely need anything else.</p>
<p>The next time you design a screen, try removing one element. Then another. Keep going until you feel resistance. That resistance is where the magic lives.</p>`
  },
  {
    title: 'WebGL Without the Headache: Three.js Performance Tips',
    category: 'Three.js',
    tags: ['threejs','webgl','performance','3d'],
    content: `<h2>The Golden Rules of WebGL Performance</h2>
<p>Three.js has democratized 3D on the web, but with great power comes great GPU consumption. Follow these rules to keep your scenes smooth.</p>
<h2>Rule 1: Never Create Inside the Animation Loop</h2>
<p>Creating new geometries, materials, or objects inside <code>requestAnimationFrame</code> causes garbage collection spikes that stutter your scene. Create once, reuse always.</p>
<h2>Rule 2: Dispose What You No Longer Need</h2>
<pre><code>geometry.dispose();
material.dispose();
texture.dispose();</code></pre>
<p>Forgetting to dispose is the #1 cause of memory leaks in Three.js applications. The renderer holds GPU memory — only you can free it.</p>
<h2>Rule 3: Control Your Pixel Ratio</h2>
<p>Never set <code>renderer.setPixelRatio(window.devicePixelRatio)</code> blindly. On a 3x Retina display you're rendering 9x the pixels. Cap it at 1.5 maximum for most use cases.</p>
<h2>Rule 4: Merge Geometries</h2>
<p>Each draw call has overhead. If you have 500 identical objects, merge them into one geometry with <code>BufferGeometryUtils.mergeGeometries()</code>. One draw call instead of 500.</p>`
  },
  {
    title: 'GSAP Secrets Nobody Talks About',
    category: 'Motion',
    tags: ['gsap','animation','motion','javascript'],
    content: `<h2>CustomEase: The Game Changer</h2>
<p>Most developers use <code>power2.out</code> and call it a day. But the real magic happens when you create easings that match your brand's personality with CustomEase.</p>
<pre><code>CustomEase.create("brandEase", "M0,0 C0.126,0.382 0.282,0.674 0.79,0.886 1,1");</code></pre>
<h2>Timeline as a Controller</h2>
<p>GSAP timelines aren't just for sequencing. You can pause, reverse, scrub, and even connect them to ScrollTrigger for scroll-driven experiences that feel alive.</p>
<h2>Context for Component Cleanup</h2>
<p>In React or any component-based framework, always use <code>gsap.context()</code> to scope your animations. This makes cleanup trivial and prevents memory leaks.</p>
<pre><code>const ctx = gsap.context(() => {
  gsap.from('.box', { y: 100, opacity: 0 });
}, containerRef);

return () => ctx.revert(); // perfect cleanup</code></pre>
<h2>matchMedia for Responsive Animations</h2>
<p>Never use window.innerWidth checks. GSAP's <code>matchMedia</code> responds to breakpoints and automatically cleans up the right animation for the right device.</p>`
  },
  {
    title: 'Building a SaaS from Zero: The 90-Day Blueprint',
    category: 'Startup',
    tags: ['saas','startup','entrepreneurship','product'],
    content: `<h2>The Idea Trap</h2>
<p>Most founders spend 90% of their time on the idea and 10% on execution. Successful founders invert this ratio. The idea is a hypothesis; the product is the experiment.</p>
<h2>Days 1-30: Validation Before Code</h2>
<p>Talk to 20 potential customers before writing a single line of code. Not to pitch — to listen. Ask about their current workflow, their biggest pain points, and what they wish existed. You'll hear your product described back to you.</p>
<h2>Days 31-60: Build the Core Loop</h2>
<p>Define the single most important action a user can take in your product. Build only that, and build it exceptionally well. Everything else is a distraction.</p>
<h2>Days 61-90: The First 10 Customers</h2>
<p>Your first customers won't come from ads. They'll come from personal outreach, communities, and referrals. Treat them like co-founders. Their feedback is worth more than any analytics tool.</p>
<p>The goal isn't to launch — it's to learn.</p>`
  },
  {
    title: 'CSS Grid Mastery: Layouts That Used to Be Impossible',
    category: 'CSS',
    tags: ['css','grid','layout','frontend'],
    content: `<h2>Beyond the Basics</h2>
<p>Most developers use CSS Grid for simple 12-column layouts. But Grid is capable of complex, magazine-style layouts that would have required JavaScript hacks just five years ago.</p>
<h2>The subgrid Revolution</h2>
<p>The <code>subgrid</code> value is now supported in all major browsers and solves the alignment problem that plagued nested grid layouts for years.</p>
<pre><code>.parent { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
.child  { grid-column: span 2; display: grid; grid-template-columns: subgrid; }</code></pre>
<h2>Named Grid Lines</h2>
<p>Name your grid lines for readable, maintainable layouts. Instead of counting columns, reference by name.</p>
<pre><code>grid-template-columns: [sidebar-start] 240px [sidebar-end main-start] 1fr [main-end];</code></pre>
<h2>Intrinsic Sizing with minmax</h2>
<p>The most powerful Grid pattern: <code>repeat(auto-fill, minmax(280px, 1fr))</code> creates a fully responsive grid with zero media queries. Items flow naturally at any viewport width.</p>`
  },
  {
    title: 'The Future of AI in Frontend Development',
    category: 'AI & ML',
    tags: ['ai','ml','frontend','future','copilot'],
    content: `<h2>From Autocomplete to Co-creator</h2>
<p>The shift from AI as a glorified autocomplete to AI as a genuine co-creator is happening faster than most developers expect. The question isn't whether AI will transform frontend development — it's when.</p>
<h2>What AI Does Well Today</h2>
<p>AI excels at boilerplate: CRUD operations, repetitive component patterns, test scaffolding, and accessibility audits. If it's something you've done ten times before, an AI assistant can probably do it faster.</p>
<h2>What Humans Will Always Do Better</h2>
<p>Design decisions require taste. User empathy requires lived experience. System architecture requires contextual judgment. The developer who learns to collaborate with AI — delegating the mechanical and owning the creative — will be extraordinarily productive.</p>
<h2>The Skill That Matters Most</h2>
<p>Prompt engineering is the new debugging. Knowing how to decompose a problem, give context, and iterate on AI output is becoming as important as knowing how to write a for loop.</p>`
  },
  {
    title: 'React Performance: The Definitive Guide',
    category: 'Development',
    tags: ['react','performance','javascript','optimization'],
    content: `<h2>The Root of All Performance Problems</h2>
<p>In React, almost every performance problem comes down to one thing: unnecessary re-renders. Before reaching for memoization, understand <em>why</em> a component is re-rendering.</p>
<h2>useMemo and useCallback: Use Sparingly</h2>
<p>These hooks have a cost — they allocate memory and add complexity. Profile first. Only memoize when you can measure the improvement.</p>
<h2>Virtualization for Long Lists</h2>
<p>Rendering 1000 list items at once is always the wrong approach. Use <code>react-virtual</code> or <code>@tanstack/virtual</code> to render only what's in the viewport.</p>
<h2>Code Splitting at the Route Level</h2>
<pre><code>const Dashboard = lazy(() => import('./Dashboard'));
&lt;Suspense fallback={&lt;Spinner /&gt;}&gt;
  &lt;Dashboard /&gt;
&lt;/Suspense&gt;</code></pre>
<p>This alone can cut your initial bundle size by 40-60% for most applications.</p>
<h2>The Chrome DevTools Profiler</h2>
<p>If you haven't used the React DevTools Profiler, start there. It shows exactly which components re-render, how often, and how long each render takes. Data beats intuition every time.</p>`
  },
  {
    title: 'Designing for Dark Mode: Beyond Just Inverting Colors',
    category: 'Design',
    tags: ['darkmode','design','css','ux'],
    content: `<h2>The Common Mistake</h2>
<p>Most dark mode implementations simply swap white for black and call it done. But true dark mode design is a complete visual restatement of your interface. Colors that look great on white can look garish, flat, or completely wrong on dark backgrounds.</p>
<h2>Elevation Through Lightness</h2>
<p>On light interfaces, we use drop shadows to convey elevation. On dark interfaces, shadows become invisible. Instead, use increasing lightness to show elevation — surfaces higher in the stack should be lighter.</p>
<h2>Desaturate Your Brand Colors</h2>
<p>Vivid, saturated colors that look great on white become visually aggressive on dark backgrounds. Desaturate your primary palette by 10-15% for dark mode. It will still feel branded but won't cause eye strain.</p>
<h2>The CSS Implementation</h2>
<pre><code>:root { --surface: #ffffff; --text: #0c0c18; }
[data-theme="dark"] { --surface: rgba(255,255,255,.04); --text: #eeeef8; }</code></pre>
<p>Use semantic color tokens, not raw values. This makes theming a configuration change, not a code rewrite.</p>`
  },
  {
    title: 'Node.js + MongoDB: Building Scalable APIs',
    category: 'Development',
    tags: ['nodejs','mongodb','api','backend'],
    content: `<h2>Why This Stack Still Dominates</h2>
<p>Five years after the MEAN stack hype, Node.js + MongoDB remains the most productive combination for building APIs quickly. The schema flexibility of MongoDB pairs beautifully with JavaScript's dynamic nature.</p>
<h2>Mongoose Best Practices</h2>
<p>Always define your schema strictly. The freedom of a schemaless database becomes a liability in a team environment. Use Mongoose validators, custom setters, and virtual properties to enforce data integrity.</p>
<h2>Pagination That Scales</h2>
<p>Offset-based pagination (<code>skip + limit</code>) breaks down at scale because MongoDB must scan all skipped documents. For large collections, use cursor-based pagination keyed on <code>_id</code> or a timestamp.</p>
<h2>Connection Pooling</h2>
<p>Never create a new database connection per request. Mongoose maintains a connection pool by default — let it. The default pool size of 5 is fine for most applications; increase it only under measured load.</p>`
  },
  {
    title: 'Lottie Animations: Making Web Apps Feel Alive',
    category: 'Motion',
    tags: ['lottie','animation','json','mobile'],
    content: `<h2>What Lottie Gets Right</h2>
<p>Lottie solves the age-old problem of bringing complex animations from After Effects to the web without video files or heavy GIFs. JSON-based, scalable, and tiny — it's become the standard for micro-animations in production apps.</p>
<h2>Performance Considerations</h2>
<p>Lottie animations run on the main thread by default. For complex animations, use the <code>CanvasRenderer</code> instead of the default SVG renderer. Canvas compositing is handled by the GPU and won't block your JavaScript.</p>
<h2>When Not to Use Lottie</h2>
<p>If your animation is a simple CSS transition, don't use Lottie. Loading the Lottie library (~60kb) for a hover effect is overkill. Reserve it for complex, multi-part animations that would be painful to recreate in CSS.</p>
<h2>Interactive Animations</h2>
<p>The most underused feature: <code>animation.goToAndStop(frame)</code>. Use this with scroll position or mouse coordinates to create animations that respond to user input in real time.</p>`
  },
  {
    title: 'The Developer Career Roadmap for 2026',
    category: 'Career',
    tags: ['career','developer','learning','2026'],
    content: `<h2>The Skills That Matter Now</h2>
<p>The technical skills that matter most in 2026 are not dramatically different from 2024, but their relative importance has shifted. AI literacy is now a baseline expectation, not a differentiator.</p>
<h2>The T-Shaped Developer</h2>
<p>Broad enough to collaborate across the stack; deep enough to be irreplaceable in at least one area. The generalist who knows a bit of everything is being squeezed from both sides — by AI from below and by specialists from above.</p>
<h2>Open Source as a Portfolio</h2>
<p>A GitHub profile with meaningful contributions speaks louder than any resume. Contributing to open source teaches you to read and understand other people's code — arguably the most important skill in professional development.</p>
<h2>Soft Skills Are Not Soft</h2>
<p>The ability to communicate technical decisions to non-technical stakeholders, to write clearly, and to disagree productively separates senior developers from everyone else. Technical skill gets you hired; communication determines how far you go.</p>`
  },
  {
    title: 'Mobile-First Design: Principles and Practice',
    category: 'Mobile',
    tags: ['mobile','responsive','design','ux'],
    content: `<h2>Why Mobile-First Is Not Optional</h2>
<p>Over 60% of web traffic now comes from mobile devices. Designing desktop-first and then "fixing" it for mobile produces inferior experiences on both platforms. Mobile-first forces better design decisions from the start.</p>
<h2>Touch Targets: The Overlooked Detail</h2>
<p>Apple's Human Interface Guidelines specify 44x44 points minimum for touch targets. Google's Material Design recommends 48x48dp. Most developers ignore this completely. Undersized touch targets are the single biggest source of frustration in mobile UIs.</p>
<h2>Thumb Zone Mapping</h2>
<p>The thumb can comfortably reach the bottom two-thirds of the screen on most phones. Primary actions should live in this zone. Destructive or secondary actions belong at the top where accidental taps are less likely.</p>
<h2>Performance Is a Feature</h2>
<p>Mobile users are frequently on 3G or slower connections. Every kilobyte matters. Use responsive images with <code>srcset</code>, compress aggressively, and defer non-critical JavaScript. A fast site feels better than a beautiful slow one.</p>`
  }
];

async function seed() {
  try {
    const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://nonameuser2358_db_user:iWpO21keE1ff7k39@cluster0.ufqceli.mongodb.net/alkemist_blog?retryWrites=true&w=majority&appName=Cluster0";
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Find or create a seed author
    let author = await User.findOne({ email: 'seed@alkemist.com' });
    if (!author) {
      author = await User.create({
        name: 'Alkemist Editorial',
        email: 'seed@alkemist.com',
        password: 'alkemist2026!',
        role: 'author'
      });
      console.log('✅ Seed author created:', author.name);
    } else {
      console.log('ℹ️  Using existing seed author');
    }

    let created = 0;
    for (const b of BLOGS) {
      const slug = slugify(b.title);
      const exists = await Blog.findOne({ slug });
      if (exists) { console.log(`⏭️  Skipping (exists): ${b.title}`); continue; }

      await Blog.create({
        title: b.title,
        slug,
        content: b.content,
        category: b.category,
        tags: b.tags,
        author: author._id,
        status: 'published',
        views: Math.floor(Math.random() * 2000) + 100,
      });
      console.log(`✅ Created: ${b.title}`);
      created++;
    }

    console.log(`\n🎉 Done! Created ${created} new blog(s). Total in DB: ${await Blog.countDocuments()}`);
    process.exit(0);
  } catch(e) {
    console.error('❌ Seed error:', e.message);
    process.exit(1);
  }
}

seed();
