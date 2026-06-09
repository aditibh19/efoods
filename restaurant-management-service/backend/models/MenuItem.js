const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  restaurantId: { required: true, type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant' },
  name: { type: String, required: true },
  description: String,
  image: [String],
  category: String,
  price: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  isAvailable: { type: Boolean, default: true },
  sizes: [{ size: String, price: Number }],
  addOns: [{ name: String, price: Number }],
  tags: [String],
  ingredients: [String],
  prepTime: Number,
  stock: Number,
  lowStockThreshold: Number,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  translations: mongoose.Schema.Types.Mixed,
}, { timestamps: true });

module.exports = (restaurantDB) => {
  return restaurantDB.models.MenuItem || restaurantDB.model('MenuItem', menuItemSchema);
};