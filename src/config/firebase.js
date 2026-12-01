const admin = require('firebase-admin');
const { getAuth } = require('firebase-admin/auth');
const credentials = require('./mychatapp-731e2-firebase-adminsdk-fbsvc-aee2859fd8.json')

admin.initializeApp({
    credential: admin.cert(credentials)
});

module.exports = { admin, auth: getAuth() };