const express=require('express');
const router= express.Router();

//if someone what to access the product then just they need to authenticate and authorise them
const authenticateUser = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

const {addProducts,getRestaurantProducts,getProductbyId,getproductbyName,updateProduct} = require('../controllers/productController');


router.get('/getproducts/:rs_id',getRestaurantProducts); //here after : , it is act like a placeholder
router.get('/search',getproductbyName);
router.get('/:pid', getProductbyId);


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
 *               rs_id: --but here do we need rs_id, we already have the rs_id as a uid gained from JWT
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