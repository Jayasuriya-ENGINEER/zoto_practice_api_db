const express=require('express');
const router= express.Router();

//if someone what to access the product then just they need to authenticate and authorise them
const authenticateUser = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

const {addProducts,getRestaurantProducts,getProductbyId,getproductbyName,updateProduct} = require('../controllers/productController');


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