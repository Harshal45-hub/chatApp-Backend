const mongoose = require('mongoose')

const messageSchema = new mongoose.Schema({
    senderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref:'user',
        required: true
    },
    message: {
        type: String,
        required: true
    },
    replayTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    isSeen: {
        type: Boolean,
        default: false
    }
}, {timestamps: true})


const messageModel = mongoose.model('message', messageSchema)

module.exports = messageModel