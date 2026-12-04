const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        fid: {
            type: String,
            required: true,
            unique: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        name: {
            type: String,
            default: '',
            trim: true,
            lowercase: true
        },

        profilePicture: {
            type: String,
            default: ''
        },

        provider: {
            type: String,
            enum: ['password', 'google.com'],
            default: 'password',
            required: true
        },

        isEmailVerified: {
            type: Boolean,
            default: false
        },

        lastLogin: {
            type: Date
        }
    },
    {
        timestamps: true
    }
);

const userModel = mongoose.model('user', userSchema)

module.exports = userModel