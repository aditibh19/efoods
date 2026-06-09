const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const connectDB = require('./config/connectDB');

// Routes
const restaurantRoutes = require('./routes/restaurantRoutes');
const authRoutes = require('./routes/authRoutes');
const menuItemRoutes = require('./routes/menuItemRoutes');

// Create app FIRST
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Debug
console.log("MONGO_URI:", process.env.MONGO_URI);

// Attach static folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Start server AFTER DB connection
connectDB()
  .then((dbs) => {
    app.locals.dbs = dbs;

    console.log("DB Connected Successfully");

    // Routes
    app.use('/api/restaurants', restaurantRoutes);
    app.use('/api/menu', menuItemRoutes);
    app.use('/api/auth', authRoutes);
    // app.use('/api/orders', orderRoutes);

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server due to DB error:', err);
    process.exit(1);
  });

module.exports = app;