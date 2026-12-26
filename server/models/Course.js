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
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);