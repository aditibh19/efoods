const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// GET ALL RESTAURANTS
exports.getAll = async (req, res) => {
  try {
    const Restaurant = req.app.locals.dbs.restaurantDB.model('Restaurant');
    const restaurants = await Restaurant.find();
    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ONE
exports.getOne = async (req, res) => {
  try {
    const Restaurant = req.app.locals.dbs.restaurantDB.model('Restaurant');
    const restaurant = await Restaurant.findById(req.params.id);
    res.json(restaurant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE
exports.create = async (req, res) => {
  try {
    const Restaurant = req.app.locals.dbs.restaurantDB.model('Restaurant');
    const restaurant = new Restaurant(req.body);
    await restaurant.save();
    res.status(201).json(restaurant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// REGISTER
exports.register = async (req, res) => {
  try {
    const Restaurant = req.app.locals.dbs.restaurantDB.model('Restaurant');

    const { name, email, password, contact } = req.body;
    const hash = await bcrypt.hash(password, 10);

    const restaurant = new Restaurant({
      name,
      email,
      password: hash,
      contact,
      image: req.files ? req.files.map(f => f.filename) : []
    });

    await restaurant.save();
    res.status(201).json(restaurant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const Restaurant = req.app.locals.dbs.restaurantDB.model('Restaurant');

    const { email, password } = req.body;

    const restaurant = await Restaurant.findOne({ email });
    if (!restaurant) return res.status(404).json({ error: 'Not found' });

    const match = await bcrypt.compare(password, restaurant.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
      { id: restaurant._id },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token, restaurant });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.update = async (req, res) => {
  try {
    const Restaurant = req.app.locals.dbs.restaurantDB.model('Restaurant');

    const updated = await Restaurant.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.remove = async (req, res) => {
  try {
    const Restaurant = req.app.locals.dbs.restaurantDB.model('Restaurant');

    await Restaurant.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// TOGGLE AVAILABILITY
exports.toggleAvailability = async (req, res) => {
  try {
    const Restaurant = req.app.locals.dbs.restaurantDB.model('Restaurant');

    const restaurant = await Restaurant.findById(req.params.id);
    restaurant.isAvailable = req.body.isAvailable;
    await restaurant.save();

    res.json(restaurant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// LOGGED RESTAURANT
exports.getLoggedRestaurant = async (req, res) => {
  try {
    const Restaurant = req.app.locals.dbs.restaurantDB.model('Restaurant');

    const token = req.headers.authorization?.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const restaurant = await Restaurant.findById(decoded.id);

    res.json(restaurant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};