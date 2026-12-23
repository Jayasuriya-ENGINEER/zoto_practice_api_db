const express=require('express');
const router=express.Router();

//after that insert the auth and authorisation step
const authenticateUser = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

const  getBalance =require('../controllers/walletController');

//swagger for wallet management

/**
 * @swagger
 * /api/wallet:
 *   get:
 *     summary: to get the wallet balance of the user
 *     tags:
 *       - WALLET
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Successful response
 *       400:
 *         description: Invalid input
 */


router.get(
    '/',
    authenticateUser,
    authorizeRoles('consumer','restaurant','admin'),
    getBalance
);

module.exports=router;