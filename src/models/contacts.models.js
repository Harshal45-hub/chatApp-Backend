const mongoose = require('mongoose')

const contactSchema = new mongoose.Schema(
    {
        host: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'user',
            required: true
        },
        contacts: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'user',
            required: true
        }],
        
    },
    { timestamps: true }
)

const contactsModel = mongoose.model('contacts', contactSchema)

module.exports = contactsModel
