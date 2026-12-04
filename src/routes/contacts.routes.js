const express = require('express')
const authMiddleware = require('../middlewares/auth.middlewares')
const contactsController = require('../controllers/contacts.controllers')

const router = express.Router()

router.post('/addContact', authMiddleware.verifyFirebaseToken, contactsController.addContact)
router.post('/removeContact', authMiddleware.verifyFirebaseToken, contactsController.removeContact)

module.exports = router