const { auth } = require('../config/firebase');

const verifyFirebaseToken = async (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;

        if (
            typeof authHeader !== 'string' ||
            !authHeader.startsWith('Bearer ')
        ) {
            return res.status(401).json({
                message: 'Unauthorized user'
            });
        }

        const token = authHeader.split(' ')[1];

        const decodedToken = await auth.verifyIdToken(token, true);

        req.user = decodedToken;

        next();

    } catch (error) {

        console.error('AUTH ERROR:', error.message);

        return res.status(401).json({
            message: 'Invalid or expired token'
        });

    }

};

module.exports = { verifyFirebaseToken };