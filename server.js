// ============================================================
// server.js - Entry point for ShoppyGlobe API
// ============================================================

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// ── Middleware ───────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ───────────────────────────────────────────────────
const productRoutes = require('./routes/productRoutes');
const cartRoutes    = require('./routes/cartRoutes');
const authRoutes    = require('./routes/authRoutes');

app.use('/api/products', productRoutes);
app.use('/api/cart',     cartRoutes);
app.use('/api/auth',     authRoutes);

// ── Root Route ───────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to ShoppyGlobe API 🛒',
    version: '1.0.0',
    endpoints: {
      products: '/api/products',
      cart:     '/api/cart',
      auth:     '/api/auth',
    },
  });
});

// ── 404 Handler ──────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// ── Global Error Handler ─────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Global Error:', err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

// ── Connect to MongoDB & Start Server ────────────────────────
const PORT      = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://root:nTFmMDWmTyxa0sZx@cluster-1.ol1csal.mongodb.net/shoppyglobe?retryWrites=true&w=majority&appName=Cluster-1';

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully');
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });