const express= require('express');
const router = express.Router();

const authenticateUser=require('../middleware/authMiddleware');
const authorizeRoles=require('../middleware/roleMiddleware');
const {getrid} =require('../controllers/sampleTest');
router.post('/getrid',
    authenticateUser,
    authorizeRoles('restaurant'),
    getrid
);

module.exports=router;