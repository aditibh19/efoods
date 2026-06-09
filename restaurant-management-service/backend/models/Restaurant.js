// models/Restaurant.js
const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  contact: String,
  description: String,
  address: String,
  country: String,
  state: String,
  city: String,
  image: [String],
  rating: { type: Number, default: 0 },
  deliveryFee: { type: Number, default: 0 },
  status: { type: String, default: 'pending' },
  isAvailable: { type: Boolean, default: true },
  openingTime: { type: String, default: '09:00' },
  closingTime: { type: String, default: '22:00' },
  createdAt: { type: Date, default: Date.now }
});

// ✅ schema only — NO mongoose.model() here
module.exports = restaurantSchema;