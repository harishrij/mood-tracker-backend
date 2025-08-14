// Load environment variables from .env file
require('dotenv').config();

// Import required modules
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Create Express app
const app = express();

// -------------------
// Middleware setup
// -------------------
app.use(cors()); // Allows cross-origin requests (needed for frontend later)
app.use(express.json()); // Allows parsing JSON in request bodies

// -------------------
// Basic routes
// -------------------

// Test route to confirm API works
app.get('/', (req, res) => {
  res.send('Mood Tracker API is running 🚀');
});

// Health check route for database connection status
app.get('/api/health', (req, res) => {
  const state = mongoose.connection.readyState; // 0=disconnected, 1=connected, 2=connecting, 3=disconnecting
  res.json({
    status: state === 1 ? 'ok' : 'not_ok',
    mongoState: state
  });
});

// -------------------
// Database connection
// -------------------
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB Atlas');
    // Start server after DB is connected
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1); // Exit if DB connection fails
  });
