const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
    },
    name: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    email: {
        type: String,
    },
    preferredDate: {
        type: String,
    },
    paymentScreenshot: {
        type: String,
    },
    status: {
        type: String,
        enum: ['Pending', 'Verified', 'Confirmed'],
        default: 'Pending',
    },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);