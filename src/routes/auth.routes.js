const express = require('express')
const authContoller = require('../controllers/auth.controllers')
const { verifyFirebaseToken } = require('../middlewares/auth.middlewares')

const router = express.Router()

router.post('/userRegistration', verifyFirebaseToken, authContoller.userRegistry)
router.post('/userGoogleSignIn', authContoller.userGoogleSignInRegistry)

module.exports = router