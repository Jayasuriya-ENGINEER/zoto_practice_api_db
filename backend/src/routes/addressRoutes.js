
const express = require('express');
const router = express.Router();

const { addAddress , getAddress ,getAddressById,updateAddress,deleteAddress} = require('../controllers/addressController');
const authenticateUser = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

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