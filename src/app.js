const express = require("express")
const authRoutes = require('./routes/auth.routes')
const contactRoutes = require('./routes/contacts.routes')
const cors = require('cors')

const app = express()

app.use(express.json())
app.use(express.urlencoded())
app.use(cors())

app.get('/', (req, res) => {
    res.send("Hello from server")
})
app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/contact', contactRoutes)

module.exports = app