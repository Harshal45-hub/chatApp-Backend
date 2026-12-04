const express = require("express")
const authRoutes = require('./routes/auth.routes')
const cors = require('cors')

const app = express()

app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
    res.send("Hello from server")
})
app.use('/api/v1/auth', authRoutes)

module.exports = app