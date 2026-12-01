const mongoose = require("mongoose")
require('dotenv').config()


const connectDB = async() => {
    try {
        const connectionInstance = await mongoose.connect(process.env.MONGODB_URI)
        console.log("MongoDB connected successfully")
        console.log(`host is: ${connectionInstance.connection.host}`)
    } catch (error) {
        console.error("MongoDB connection failed:", error)
        throw error
    }
}

module.exports = connectDB