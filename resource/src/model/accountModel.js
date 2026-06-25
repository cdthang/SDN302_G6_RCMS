const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true
        },
        phone: {
            type: String,
            trim: true
        },
        avatarUrl: {
            type: String,
            default: null,
            trim: true
        },
        dateOfBirth: {
            type: Date
        },
        address: {
            type: String,
            trim: true
        }
    },
    {
        _id: false
    }
);

const accountSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true
        },
        passwordHash: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: ['ADMIN', 'MANAGER', 'RENTER'],
            required: true
        },
        profile: {
            type: profileSchema,
            required: true
        },
        status: {
            type: String,
            enum: ['ACTIVE', 'INACTIVE'],
            default: 'ACTIVE'
        },
        lastLoginAt: {
            type: Date,
            default: null
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Account',
            default: null
        }
    },
    {
        timestamps: true,
        collection: 'accounts'
    }
);

module.exports = mongoose.model('Account', accountSchema);
