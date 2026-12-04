const mongoose = require('mongoose')

const chatSchema = new mongoose.Schema({
    receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    message: {
        type: String,
        required: true
    },
    isOnline: {
        type: String,
        enum: ['online', 'offline'],
        default: 'offline'
    },
    isSeen : {
        type: Boolean,
        default: false
    }
})


const chatModel = mongoose.model('chats', chatSchema)

module.exports = chatModel