const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema(
    {
        reportCode: {
            type: String,
            required: true,
            trim: true,
            unique: true
        },
        houseId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        },
        roomId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Account',
            required: true
        },
        category: {
            type: String,
            enum: ['PLUMBING', 'EQUIPMENT', 'BILLING', 'OTHER'],
            required: true
        },
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        attachments: {
            type: [String],
            default: []
        },
        priority: {
            type: String,
            enum: ['LOW', 'MEDIUM', 'HIGH'],
            default: 'LOW'
        },
        status: {
            type: String,
            enum: ['OPEN', 'IN_PROGRESS', 'RESOLVED'],
            default: 'OPEN'
        },
        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Account',
            default: null
        },
        resolution: {
            type: String,
            default: null,
            trim: true
        },
        resolvedAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true,
        collection: 'reports'
    }
);

module.exports = mongoose.model('Report', reportSchema);
