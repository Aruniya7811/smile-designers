const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    products: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
            },
            quantity: {
                type: Number,
                default: 1,
            },
            price: Number,
        },
    ],
    totalAmount: {
        type: Number,
        required: true,
    },
    customerName: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    paymentScreenshot: {
        type: String,
    },
    status: {
        type: String,
        enum: ['Pending', 'Verified', 'Shipped', 'Delivered'],
        default: 'Pending',
    },
    // Tracking details
    courier: { type: String },
    trackingId: { type: String },
    trackingUrl: { type: String },
    timeline: [
        {
            status: String,
            note: String,
            at: { type: Date, default: Date.now },
        },
    ],
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);