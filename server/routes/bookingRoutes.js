const express = require('express');
const router = express.Router();
const {
    createBooking,
    getMyBookings,
    getAllBookings,
    updateBookingStatus,
    deleteBooking,
} = require('../controllers/bookingController');
const { protect, optionalAuth, admin } = require('../middleware/authMiddleware');
const upload = require('../config/multerConfig');

router.post('/', optionalAuth, upload.single('paymentScreenshot'), createBooking);
router.get('/my', protect, getMyBookings);
router.get('/', protect, admin, getAllBookings);
router.put('/:id/status', protect, admin, updateBookingStatus);
router.delete('/:id', protect, admin, deleteBooking);

module.exports = router;