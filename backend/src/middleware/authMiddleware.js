
const jwt = require('jsonwebtoken');

const authenticateUser = (req, res, next) => {
    try {
        // 1. Get Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                status: false,
                msg: 'Access token is required'
            });
        }

        // 2. Extract token to be split by bearer and then token
        const token = authHeader.split(' ')[1];

        // 3. Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );

        // 4. Store verified user details in request for future reference , so that there is no need to send the uid for every query we send
        req.user = {
            uid: decoded.uid,
            role: decoded.role
        };
        console.log(req.user.uid);
        console.log(req.user.role);

        next();

    } catch (error) {

        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                status: false,
                msg: 'Access token has expired. Please login again.'
            });
        }

        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                status: false,
                msg: 'Invalid access token'
            });
        }

        next(error);
    }
};

module.exports = authenticateUser;
