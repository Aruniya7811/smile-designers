const Booking = require('../models/Booking');
const Course = require('../models/Course');

// Create booking (anyone can book a class)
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

// Update booking status (admin only)
const updateBookingStatus = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        booking.status = req.body.status || booking.status;
        const updatedBooking = await booking.save();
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
    getAllBookings,
    updateBookingStatus,
    deleteBooking,
};