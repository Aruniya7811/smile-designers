const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    duration: {
        type: String,
        required: true,
    },
    fee: {
        type: Number,
        required: true,
    },
    mode: {
        type: String,
        enum: ['Online', 'Offline', 'Online / Offline'],
        default: 'Online / Offline',
    },
    image: {
        type: String,
    },
    // Total seats. 0 na limit illa
    seats: {
        type: Number,
        default: 0,
    },
    // Example: "Morning batch, 10 AM to 12 PM"
    batchInfo: {
        type: String,
    },
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);