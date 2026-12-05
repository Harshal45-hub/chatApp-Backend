const { auth, admin } = require('../config/firebase')
const userModel = require('../models/users.models')


const userRegistry = async (req, res) => {

    try {

        const { email, fid } = req.body

        if (!email || !fid) {
            return res.status(400).json({
                message: "enter the credentilas properly"
            })
        }

        const firebaseUser = await auth.createUser({
            email: email,
        })

        if (!firebaseUser) {
            return res.status(409).json({
                message: "verify the email or password"
            })
        }

        const isUserAlreadyExists = await userModel.findOne({
            email: email
        })

        if (isUserAlreadyExists) {
            return res.status(200).json({
                message: "user already exists"
            })
        }

        const user = await userModel.create({
            fid: firebaseUser.uid,
            email
        })

        res.status(200).json({
            message: "user created successfully !!!",
            user: user
        })


    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }

}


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