const { auth, admin } = require('../config/firebase')
const userModel = require('../models/users.models')


const userRegistry = async (req, res) => {

    try {

        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                message: "enter the credentilas properly"
            })
        }

        const firebaseUser = await auth.createUser({
            email: email,
            password: password,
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

        const { token } = req.body

        if(!token){
            return res.status(400).json({
                message: "token did not found!!"
            })
        }

        const decodedToken = await auth.verifyIdToken(token)

        const { uid, email, name } = decodedToken

        const userRecord = await auth.getUser(uid)

        const provider = userRecord.providerData[0].providerId || 'unknown'

        const isUserAlreadyExists = await userModel.findOne({
            email: email
        })

        if (isUserAlreadyExists) {
            return res.status(200).json({
                message: "user already exists"
            })
        }

        const user = await userModel.create({
            fid: uid,
            email: email,
            name: name,
            provider: provider
        })

        res.status(200).json({
            message: "user created!!!",
            user: user
        })

    } catch (error) {

        return res.status(500).json({
            message: "internal server error !!!"
        })

    }

}


module.exports = { userRegistry, userGoogleSignInRegistry }