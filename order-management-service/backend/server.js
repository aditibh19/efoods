const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const cors = require('cors');
const session = require('express-session');
const connectDB = require('./config/connectDB');
const authRoutes = require('./routes/authRoutes');
const cartRoutes = require('./routes/cartRoutes.js');
const orderRoutes = require('./routes/orderRoutes');

dotenv.config();

const app = express();

// ✅ CORS — must be before everything else
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// ✅ Preflight fix
app.options('*', cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// ✅ Body parser
app.use(express.json());

// ✅ Session
app.use(session({
  secret: process.env.JWT_SECRET || "secret123",
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    sameSite: "lax"
  }
}));

// Global DB holder
let dbConnections = {};

// DB connect
connectDB().then((connections) => {
  dbConnections = connections;
  app.locals.dbs = dbConnections;

  app.use('/api/auth', authRoutes);
  app.use('/api/cart', cartRoutes);
  app.use('/api/orders', orderRoutes);

  const PORT = process.env.PORT || 5002;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

}).catch((err) => {
  console.error('DB error:', err);
  process.exit(1);
});

module.exports = app;