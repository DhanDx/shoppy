// ============================================================
// seed.js - Seed the database with sample products
// Run: node seed.js
// ============================================================

const mongoose = require('mongoose');
const dotenv   = require('dotenv');
const Product  = require('./models/Product');

dotenv.config();

const sampleProducts = [
  {
    name:          'Wireless Noise-Cancelling Headphones',
    description:   'Premium over-ear headphones with 30-hour battery life and active noise cancellation.',
    price:         149.99,
    stockQuantity: 50,
    category:      'Electronics',
    imageUrl:      'https://via.placeholder.com/300x300?text=Headphones',
  },
  {
    name:          'Mechanical Gaming Keyboard',
    description:   'RGB backlit mechanical keyboard with Cherry MX switches for ultimate gaming performance.',
    price:         89.99,
    stockQuantity: 30,
    category:      'Electronics',
    imageUrl:      'https://via.placeholder.com/300x300?text=Keyboard',
  },
  {
    name:          'Running Shoes - Men\'s',
    description:   'Lightweight and breathable running shoes with cushioned sole for long-distance comfort.',
    price:         64.99,
    stockQuantity: 100,
    category:      'Footwear',
    imageUrl:      'https://via.placeholder.com/300x300?text=RunningShoes',
  },
  {
    name:          'Stainless Steel Water Bottle',
    description:   'Insulated 32oz bottle that keeps drinks cold for 24 hours and hot for 12 hours.',
    price:         24.99,
    stockQuantity: 200,
    category:      'Kitchen',
    imageUrl:      'https://via.placeholder.com/300x300?text=WaterBottle',
  },
  {
    name:          'Yoga Mat Premium',
    description:   'Extra-thick non-slip yoga mat with alignment lines and carrying strap.',
    price:         39.99,
    stockQuantity: 75,
    category:      'Sports',
    imageUrl:      'https://via.placeholder.com/300x300?text=YogaMat',
  },
  {
    name:          '4K Webcam',
    description:   'Ultra-HD webcam with built-in microphone, auto-focus and low-light correction.',
    price:         79.99,
    stockQuantity: 40,
    category:      'Electronics',
    imageUrl:      'https://via.placeholder.com/300x300?text=Webcam',
  },
  {
    name:          'Ergonomic Office Chair',
    description:   'Adjustable lumbar support chair with breathable mesh back and armrests.',
    price:         299.99,
    stockQuantity: 15,
    category:      'Furniture',
    imageUrl:      'https://via.placeholder.com/300x300?text=OfficeChair',
  },
  {
    name:          'Smart Watch',
    description:   'Fitness tracker with heart rate monitor, GPS, and 7-day battery life.',
    price:         199.99,
    stockQuantity: 60,
    category:      'Electronics',
    imageUrl:      'https://via.placeholder.com/300x300?text=SmartWatch',
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://root:nTFmMDWmTyxa0sZx@cluster-1.ol1csal.mongodb.net/shoppyglobe?retryWrites=true&w=majority&appName=Cluster-1');
    console.log('✅ Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert sample products
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`🌱 Seeded ${inserted.length} products successfully`);

    inserted.forEach((p) => console.log(`   • ${p.name} (ID: ${p._id})`));

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

seedDB();