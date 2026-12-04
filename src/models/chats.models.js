const mongoose = require('mongoose')

const chatSchema = new mongoose.Schema({

    isOnline: {
        type: String,
        enum: ['online', 'offline'],
        default: 'offline'
    },
    lastMessage: {
        type: String,
        required: true
    },
    lastMessageAt: {
        type: Date
    }
    
})


const chatModel = mongoose.model('chats', chatSchema)

module.exports = chatModel