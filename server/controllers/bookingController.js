const Booking = require('../models/Booking');
const Course = require('../models/Course');
const { createNotification } = require('./notificationController');

const STATUSES = ['Pending', 'Verified', 'Confirmed'];

const bookingMessages = {
    Pending: 'Your booking is waiting for payment verification.',
    Verified: 'Your payment is verified. We will confirm your seat shortly.',
    Confirmed: 'Your seat is confirmed. See you in class!',
};

// Create booking (guest or logged-in)
const createBooking = async (req, res) => {
    try {
        const { course, name, phone, email, preferredDate } = req.body;

        const courseDoc = await Course.findById(course);
        if (!courseDoc) {
            return res.status(404).json({ message: 'Course not found' });
        }

        // Seats limit irundha, full aana booking edukkaadhu
        if (courseDoc.seats > 0) {
            const taken = await Booking.countDocuments({ course });
            if (taken >= courseDoc.seats) {
                return res.status(400).json({
                    message: 'Sorry, this course is full. Please contact us for the next batch.',
                });
            }
        }

        const booking = await Booking.create({
            user: req.user ? req.user._id : undefined,
            course,
            name,
            phone,
            email,
            preferredDate,
            paymentScreenshot: req.file ? req.file.path : undefined,
        });

        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// My bookings (logged-in user)
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id })
            .populate('course', 'name fee duration mode batchInfo image')
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all bookings (admin only)
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({})
            .populate('course', 'name fee duration')
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update status + message (admin only). Student ku notification save aagum
const updateBookingStatus = async (req, res) => {
    try {
        const { status, note } = req.body;

        if (status && !STATUSES.includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const booking = await Booking.findById(req.params.id).populate('course', 'name');
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        const statusChanged = Boolean(status) && status !== booking.status;
        const cleanNote = note !== undefined ? note.trim() : undefined;
        const noteChanged = cleanNote !== undefined && cleanNote !== (booking.note || '');

        if (statusChanged) booking.status = status;
        if (cleanNote !== undefined) booking.note = cleanNote;

        const updatedBooking = await booking.save();

        if ((statusChanged || noteChanged) && booking.user) {
            const message =
                [bookingMessages[booking.status], booking.note].filter(Boolean).join(' ') ||
                `Status updated to ${booking.status}.`;

            await createNotification({
                user: booking.user,
                title: `Class booking ${booking._id.toString().slice(-6).toUpperCase()}: ${booking.status}`,
                message,
                link: '/my-bookings',
                type: 'booking',
            });
        }

        res.json(updatedBooking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete booking (admin only)
const deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        await booking.deleteOne();
        res.json({ message: 'Booking removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createBooking,
    getMyBookings,
    getAllBookings,
    updateBookingStatus,
    deleteBooking,
};