const mongoose = require('mongoose');
const Restaurant = require('./models/Restaurant');

require('dotenv').config();

const MONGO_URI = process.env.restaurantServiceDB_MONGO_URI;

const seedRestaurants = async () => {
  try {
    await mongoose.connect(MONGO_URI);

    console.log('✅ MongoDB Connected');

    await Restaurant.deleteMany();

    const data = [
      {
        name: "Burger King Colombo",
        email: "bk@efoods.com",
        password: "123456",
        contact: "0771234567",
        description: "Best burgers in town",
        address: "Colombo 03",
        country: "Sri Lanka",
        state: "Western",
        city: "Colombo",
        image: [
          "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80"
        ],
        rating: 4.5
      },
      {
        name: "Pizza Hut",
        email: "pizza@efoods.com",
        password: "123456",
        contact: "0772234567",
        description: "Cheesy pizzas",
        address: "Colombo 05",
        country: "Sri Lanka",
        state: "Western",
        city: "Colombo",
        image: [
          "https://plus.unsplash.com/premium_photo-1673439304183-8840bd0dc1bf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        ],rating: 4.2
      },
      {
        name: "KFC",
        email: "kfc@efoods.com",
        password: "123456",
        contact: "0773234567",
        description: "Fried chicken",
        address: "Kandy",
        country: "Sri Lanka",
        state: "Central",
        city: "Kandy",
        image: [
"https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?q=80&w=1167&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"        ],
        rating: 4.3
      },
      {
        name: "Subway",
        email: "subway@efoods.com",
        password: "123456",
        contact: "0774234567",
        description: "Healthy sandwiches",
        address: "Colombo 07",
        country: "Sri Lanka",
        state: "Western",
        city: "Colombo",
        image: [
"https://images.unsplash.com/photo-1644625143311-9510da7614a1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"        ],
        rating: 4.0
      },
      {
        name: "Indian Spice",
        email: "indian@efoods.com",
        password: "123456",
        contact: "0775234567",
        description: "Indian food",
        address: "Colombo 04",
        country: "Sri Lanka",
        state: "Western",
        city: "Colombo",
        image: [
"https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"        ],
        rating: 4.6
      },
      {
        name: "Seafood Paradise",
        email: "seafood@efoods.com",
        password: "123456",
        contact: "0776234567",
        description: "Fresh seafood",
        address: "Negombo",
        country: "Sri Lanka",
        state: "Western",
        city: "Negombo",
        image: [
"https://images.unsplash.com/photo-1695606452842-e524195141e9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"        ],
        rating: 4.7
      }
    ];

    await Restaurant.insertMany(data);

    console.log('🎉 6 Restaurants inserted successfully');

    process.exit();
  } catch (err) {
    console.error('❌ Seed error:', err);
    process.exit(1);
  }
};

seedRestaurants();