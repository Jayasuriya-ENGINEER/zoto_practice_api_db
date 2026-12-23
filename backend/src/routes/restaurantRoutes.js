
const express = require('express');
const router = express.Router();

const {registerRestaurant} = require('../controllers/restaurantController');

//swagger for restaurant registration
/**
 * @swagger
 * /api/restaurants:
 *   post:
 *     summary: to register the restaurant address
 *     tags:
 *       - HOTEL
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               uid:
 *                 type: string
 *                 format: uuid
 *                 description: to get the uid , register as restaurant in the hotel
 *               latitude:
 *                 type: number
 *                 format: double
 *                 example: 37.7749
 *               longitude:
 *                 type: number
 *                 format: double
 *                 example: -122.4194
 *     responses:
 *       201:
 *         description: Successful response
 *       400:
 *         description: Invalid input
 */

router.post('/', registerRestaurant);

module.exports = router;
