const express=require('express');
const router=express.Router();

//after that insert the auth and authorisation step
const authenticateUser = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

const  getBalance =require('../controllers/walletController');

router.post(
    '/',
    authenticateUser,
    authorizeRoles('consumer','restaurant','admin'),
    getBalance
);

module.exports=router;