const express=require('express');
const router=express.Router();

const {createOrder}=require('../controllers/orderController');
const authenticateUser = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

router.post(
    '/create',
    authenticateUser,
    authorizeRoles('consumer'),
    createOrder
);

module.exports=router;