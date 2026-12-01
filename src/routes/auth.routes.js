const express = require('express')
const authContoller = require('../controllers/auth.controllers')

const router = express.Router()

router.post('/userRegistration', authContoller.userRegistry)
router.post('/userGoogleSignIn', authContoller.userGoogleSignInRegistry)

module.exports = router