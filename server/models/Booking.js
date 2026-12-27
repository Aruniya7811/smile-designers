const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    // Login panni book pannina mattum
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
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
    // Admin student ku anuppura message (class timing, enna kondu varanum...)
    note: {
        type: String,
    },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);