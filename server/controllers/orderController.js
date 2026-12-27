const Order = require('../models/Order');
const { createNotification } = require('./notificationController');

const STATUSES = ['Pending', 'Verified', 'Shipped', 'Delivered'];

const statusMessages = {
    Pending: 'Your order is waiting for payment verification.',
    Verified: 'Your payment is verified. We are preparing your order.',
    Shipped: 'Your order is on the way!',
    Delivered: 'Your order has been delivered. Thank you for shopping with us!',
};

// Create order (logged-in user)
const createOrder = async (req, res) => {
    try {
        const { customerName, phone, address, totalAmount } = req.body;

        let products = req.body.products;
        if (typeof products === 'string') {
            products = JSON.parse(products);
        }

        if (!products || products.length === 0) {
            return res.status(400).json({ message: 'No order items' });
        }

        const order = await Order.create({
            user: req.user._id,
            products,
            totalAmount,
            customerName,
            phone,
            address,
            paymentScreenshot: req.file ? req.file.path : undefined,
            timeline: [{ status: 'Pending', note: 'Order placed. Waiting for payment verification.' }],
        });

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get my orders (logged-in user)
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id })
            .populate('products.product', 'name image price')
            .sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all orders (admin only)
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find({})
            .populate('user', 'name email')
            .populate('products.product', 'name image price')
            .sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update status + tracking details (admin only). Customer ku notification save aagum
const updateOrderStatus = async (req, res) => {
    try {
        const { status, courier, trackingId, trackingUrl, note } = req.body;

        if (status && !STATUSES.includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        const cleanNote = (note || '').trim();
        const statusChanged = Boolean(status) && status !== order.status;
        const trackingChanged =
            (courier !== undefined && courier.trim() !== (order.courier || '')) ||
            (trackingId !== undefined && trackingId.trim() !== (order.trackingId || '')) ||
            (trackingUrl !== undefined && trackingUrl.trim() !== (order.trackingUrl || ''));

        if (courier !== undefined) order.courier = courier.trim();
        if (trackingId !== undefined) order.trackingId = trackingId.trim();
        if (trackingUrl !== undefined) order.trackingUrl = trackingUrl.trim();
        if (statusChanged) order.status = status;

        if (statusChanged || trackingChanged || cleanNote) {
            const text =
                cleanNote ||
                (statusChanged ? statusMessages[order.status] : 'Tracking details updated.');

            order.timeline.push({ status: order.status, note: text });
            await order.save();

            const parts = [text];
            if (order.courier || order.trackingId) {
                parts.push(`Courier: ${order.courier || '-'} | Tracking ID: ${order.trackingId || '-'}`);
            }

            await createNotification({
                user: order.user,
                title: `Order ${order._id.toString().slice(-6).toUpperCase()}: ${order.status}`,
                message: parts.join(' '),
                link: '/my-orders',
                type: 'order',
            });
        } else {
            await order.save();
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete order (admin only)
const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        await order.deleteOne();
        res.json({ message: 'Order removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus,
    deleteOrder,
};