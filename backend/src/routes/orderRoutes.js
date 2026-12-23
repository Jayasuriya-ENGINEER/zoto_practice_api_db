const express=require('express');
const router=express.Router();

const {createOrder}=require('../controllers/orderController');
const authenticateUser = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');


/**
 * @swagger
 * /api/order/create:
 *   post:
 *     summary: Create a new food order
 *     tags:
 *       - Orders
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               p_aid:
 *                 type: string
 *               p_items:
 *                 type: array
 *     responses:
 *       201:
 *         description: Order created successfully
 */


router.post(
    '/create',
    authenticateUser,
    authorizeRoles('consumer'),
    createOrder
);

module.exports=router;