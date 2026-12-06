const { auth, admin } = require('../config/firebase')
const userModel = require('../models/users.models')


const userRegistry = async (req, res) => {

    try {

        const {
            uid,
            email,
            name,
            picture,
            email_verified,
            firebase
        } = req.user;

        if (!uid || !email) {
            return res.status(400).json({
                message: 'User details missing'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const provider = firebase?.sign_in_provider === 'google.com'
            ? 'google.com'
            : 'password';

        // Find existing user using Firebase UID
        let user = await userModel.findOne({
            fid: uid
        });

        if (user) {

            user.lastLogin = new Date();
            user.isEmailVerified = !!email_verified;

            await user.save();

            return res.status(200).json({
                message: 'User already registered',
                user
            });
        }

        // Check email duplication
        const existingEmail = await userModel.findOne({
            email: normalizedEmail
        });

        if (existingEmail) {
            return res.status(409).json({
                message: 'Email already registered with another account'
            });
        }

        // Create MongoDB user
        user = await userModel.create({
            fid: uid,
            email: normalizedEmail,
            name: name || '',
            profilePicture: picture || '',
            provider,
            isEmailVerified: !!email_verified,
            lastLogin: new Date()
        });

        return res.status(201).json({
            message: 'User registered successfully',
            user
        });

    } catch (error) {

        console.log('USER REGISTRY ERROR:', error);

        return res.status(500).json({
            message: error.message
        });
    }
};


const userGoogleSignInRegistry = async (req, res) => {

    try {

        const { token } = req.body;

        if (!token) {
            return res.status(400).json({
                message: 'Token not found'
            });
        }

        // Verify Firebase ID Token
        const decodedToken = await auth.verifyIdToken(token);

        const { uid, email, name, picture } = decodedToken;

        if (!email) {
            return res.status(400).json({
                message: 'Email not found'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // First check using Firebase UID
        let user = await userModel.findOne({
            fid: uid
        });

        if (user) {

            user.lastLogin = new Date();

            await user.save();

            return res.status(200).json({
                message: 'User already registered',
                user
            });
        }

        // Check whether email already exists with another UID
        const existingEmail = await userModel.findOne({
            email: normalizedEmail
        });

        if (existingEmail) {
            return res.status(409).json({
                message: 'Email already exists with a different Firebase UID'
            });
        }

        // Create MongoDB user
        user = await userModel.create({
            fid: uid,
            email: normalizedEmail,
            name: name || '',
            profilePicture: picture || '',
            provider: 'google.com',
            isEmailVerified: decodedToken.email_verified || false,
            lastLogin: new Date()
        });

        return res.status(201).json({
            message: 'User registered successfully',
            user
        });

    } catch (error) {

        console.log('GOOGLE REGISTRATION ERROR:', error.message);

        return res.status(500).json({
            message: error.message
        });
    }
};


module.exports = { userRegistry, userGoogleSignInRegistry }