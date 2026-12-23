const express=require('express');
const router= express.Router();

//if someone what to access the product then just they need to authenticate and authorise them
const authenticateUser = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

const {addProducts,getRestaurantProducts,getProductbyId,getproductbyName,updateProduct} = require('../controllers/productController');


//for search by pid
/**
 * @swagger
 * /api/products/{pid}:
 *   get:
 *     summary: Get product by ID
 *     tags:
 *       - HOTEL
 *     parameters:
 *       - in: path
 *         name: pid
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Product ID
 *     responses:
 *       200:
 *         description: Product retrieved successfully
 *       404:
 *         description: Product not found
 */

//get the products of the restaurant by rs_id
/**
 * @swagger
 * /api/products/getproducts/{rs_id}:
 *   get:
 *     summary: Get all products of a restaurant
 *     tags:
 *       - HOTEL
 *     parameters:
 *       - in: path
 *         name: rs_id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Restaurant ID
 *     responses:
 *       200:
 *         description: Products retrieved successfully
 *       400:
 *         description: Invalid restaurant ID
 */

//get the products by name
/**
 * @swagger
 * /api/products/search:
 *   get:
 *     summary: Search products by name
 *     tags:
 *       - HOTEL
 *     parameters:
 *       - in: query
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *         example: Cold Coffee
 *         description: Product name to search
 *     responses:
 *       200:
 *         description: Matching products retrieved successfully
 *       400:
 *         description: Product name is required
 */

//patch work
/**
 * @swagger
 * /api/products/{pid}:
 *   patch:
 *     summary: Update product details
 *     tags:
 *       - HOTEL
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pid
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Product ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Fresh Cold Coffee
 *               category:
 *                 type: string
 *                 example: Beverages
 *               price:
 *                 type: number
 *                 format: double
 *                 example: 140.50
 *               description:
 *                 type: string
 *                 example: Freshly prepared cold coffee
 *               availability:
 *                 type: integer
 *                 example: 15
 *     responses:
 *       200:
 *         description: Product updated successfully
 *       404:
 *         description: Product not found
 */


/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: for adding products it is in the type of 
 *     tags:
 *       - HOTEL
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               rs_id:
 *                 type: string
 *                 format: uuid
 *               category:
 *                 type: string
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *                 format: double
 *               description:
 *                 type: string
 *               availability:
 *                 type: numbers
 *                 example: 10
 *     responses:
 *       201:
 *         description: Successful response
 *       400:
 *         description: Invalid input
 */








router.get('/getproducts/:rs_id',getRestaurantProducts); //here after : , it is act like a placeholder
router.get('/search',getproductbyName);
router.get('/:pid', getProductbyId);






// Protected routes - only restaurants and admins
router.post(
    '/',
    authenticateUser,
    authorizeRoles('restaurant', 'admin'),
    addProducts
);

router.patch(
    '/:pid',
    authenticateUser,
    authorizeRoles('restaurant', 'admin'),
    updateProduct
);

module.exports = router; 