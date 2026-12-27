const Notification = require('../models/Notification');

// Order / booking controllers idhai use pannum
const createNotification = async ({ user, title, message, link, type }) => {
    if (!user) return;
    try {
        await Notification.create({ user, title, message, link, type });
    } catch (error) {
        console.log('Notification error:', error.message);
    }
};

// My notifications
const getMyNotifications = async (req, res) => {
    try {
        const items = await Notification.find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .limit(50);
        const unread = await Notification.countDocuments({
            user: req.user._id,
            read: false,
        });
        res.json({ items, unread });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const markRead = async (req, res) => {
    try {
        await Notification.updateOne(
            { _id: req.params.id, user: req.user._id },
            { read: true }
        );
        res.json({ message: 'Marked as read' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const markAllRead = async (req, res) => {
    try {
        await Notification.updateMany({ user: req.user._id, read: false }, { read: true });
        res.json({ message: 'All marked as read' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createNotification, getMyNotifications, markRead, markAllRead };