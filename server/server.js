const express  = require('express');
const dotenv   = require('dotenv');
const path     = require('path');
const cors     = require('cors');
const morgan   = require('morgan');
const connectDB = require('./config/db');

// Load env — works locally (.env file) and on deployment (platform env vars)
dotenv.config({ path: path.join(__dirname, '.env') });

// Connect to MongoDB
connectDB();

const app = express();
const isProd = process.env.NODE_ENV === 'production';

// ── Middleware ──────────────────────────────────────
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cors());
if (!isProd) app.use(morgan('dev')); // disable verbose logs in production

// ── API Routes ──────────────────────────────────────
app.use('/api/auth',  require('./routes/authRoutes'));
app.use('/api/blogs', require('./routes/blogRoutes'));

// ── Health check (deployment platforms ping this) ──
app.get('/api/health', (req, res) => {
  const mongoose = require('mongoose');
  res.json({
    status: 'ok',
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    env: isProd ? 'production' : 'development'
  });
});

// ── Serve static frontend ──────────────────────────
app.use(express.static(path.join(__dirname, '../client')));

// ── Fallback: any unknown GET → index.html ─────────
// Note: Express 5 doesn't support `*` wildcard — use regex instead
app.get(/^(?!\/api\/).*/, (req, res) => {
  res.sendFile(path.join(__dirname, '../client', 'index.html'));
});

// ── Start ──────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} [${isProd ? 'PRODUCTION' : 'DEVELOPMENT'}]`);
});
