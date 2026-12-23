
const express = require('express');
const router = express.Router();

const { addAddress , getAddress ,getAddressById,updateAddress,deleteAddress} = require('../controllers/addressController');
const authenticateUser = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');


/**
 * @swagger
 * /api/address:
 *   post:
 *     summary: Add a new delivery address
 *     tags:
 *       - ADDRESS
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               location_detail:
 *                 type: string
 *                 example: Anna University, Chennai
 *               latitude:
 *                 type: number
 *                 format: double
 *                 example: 13.0108
 *               longitude:
 *                 type: number
 *                 format: double
 *                 example: 80.2350
 *     responses:
 *       201:
 *         description: Address added successfully
 *       400:
 *         description: Invalid address details
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Unauthorized role
 */


/**
 * @swagger
 * /api/address/get:
 *   post:
 *     summary: Get all addresses of the logged-in user
 *     tags:
 *       - ADDRESS
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Addresses retrieved successfully
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Unauthorized role
 */


/**
 * @swagger
 * /api/address/{aid}:
 *   get:
 *     summary: Get address by ID
 *     tags:
 *       - ADDRESS
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: aid
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Address ID
 *     responses:
 *       200:
 *         description: Address retrieved successfully
 *       404:
 *         description: Address not found
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Unauthorized role
 */



/**
 * @swagger
 * /api/address/{aid}:
 *   patch:
 *     summary: Update an existing address
 *     tags:
 *       - ADDRESS
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: aid
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Address ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               location_detail:
 *                 type: string
 *                 example: MIT Campus, Chennai
 *               latitude:
 *                 type: number
 *                 format: double
 *                 example: 13.0120
 *               longitude:
 *                 type: number
 *                 format: double
 *                 example: 80.2360
 *     responses:
 *       200:
 *         description: Address updated successfully
 *       400:
 *         description: Invalid update details
 *       404:
 *         description: Address not found
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Unauthorized role
 */

/**
 * @swagger
 * /api/address/{aid}:
 *   delete:
 *     summary: Delete an address
 *     tags:
 *       - ADDRESS
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: aid
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Address ID
 *     responses:
 *       200:
 *         description: Address deleted successfully
 *       404:
 *         description: Address not found
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Unauthorized role
 */

router.post(
    '/',
    authenticateUser,
    authorizeRoles('consumer'),
    addAddress
);

router.post(
    '/get',
    authenticateUser,
    authorizeRoles('consumer'),
    getAddress
);

router.get(
    '/:aid',
    authenticateUser,
    authorizeRoles('consumer'),
    getAddressById
);

router.patch(
    '/:aid',
    authenticateUser,
    authorizeRoles('consumer'),
    updateAddress
);

router.delete(
    '/:aid',
    authenticateUser,
    authorizeRoles('consumer'),
    deleteAddress
);



module.exports = router;