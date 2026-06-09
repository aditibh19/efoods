const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const connectDB = async () => {
  try {
    const orderDB = await mongoose.createConnection(
      process.env.orderServiceDB_MONGO_URI
    ).asPromise();

    const restaurantDB = await mongoose.createConnection(
      process.env.restaurantServiceDB_MONGO_URI
    ).asPromise();

    const deliveryDB = await mongoose.createConnection(
      process.env.deliveryServiceDB_MONGO_URI
    ).asPromise();

    const paymentDB = await mongoose.createConnection(
      process.env.paymentServiceDB_MONGO_URI
    ).asPromise();

    console.log('Connected to all MongoDB databases.');
    return { orderDB, restaurantDB, deliveryDB, paymentDB };

  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;