
const express = require('express');
const router = express.Router();

const { registerUser,loginUser} = require('../controllers/userController');




/**
 * @swagger
 * /api/users/login:
 *   post:
 *     summary: For user login or sign in
 *     tags:
 *       - ONBOARDING
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - ph
 *               - password
 *             properties:
 *               ph:
 *                 type: string
 *                 example: "9876543211"
 *               password:
 *                 type: string
 *                 example: "test@12345"
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Invalid credentials
 *
 * /api/users/register:
 *   post:
 *     summary: For user registration or sign up
 *     tags:
 *       - ONBOARDING
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - ph
 *               - password
 *               - role
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Test User"
 *               ph:
 *                 type: string
 *                 example: "9876543211"
 *               password:
 *                 type: string
 *                 example: "test@12345"
 *               role:
 *                 type: string
 *                 enum:
 *                   - raider
 *                   - restaurant
 *                   - customer
 *                   - admin
 *     responses:
 *       201:
 *         description: Registration successful
 *       400:
 *         description: Invalid input
 *       409:
 *         description: User already exists
 */



router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;