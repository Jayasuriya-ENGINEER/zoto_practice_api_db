
const express = require('express');
const router = express.Router();

const {registerRestaurant} = require('../controllers/restaurantController');

router.post('/', registerRestaurant);

module.exports = router;
