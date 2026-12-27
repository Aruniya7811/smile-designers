const Course = require('../models/Course');
const Booking = require('../models/Booking');

// Ovvoru course ku booked count + seatsLeft add pannum
const withSeats = async (courses) => {
    const counts = await Booking.aggregate([
        { $group: { _id: '$course', count: { $sum: 1 } } },
    ]);
    const booked = new Map(counts.map((c) => [String(c._id), c.count]));

    return courses.map((course) => {
        const data = course.toObject();
        data.booked = booked.get(String(course._id)) || 0;
        data.seatsLeft = data.seats > 0 ? Math.max(data.seats - data.booked, 0) : null;
        return data;
    });
};

// Get all courses
const getCourses = async (req, res) => {
    try {
        const courses = await Course.find({}).sort({ createdAt: -1 });
        res.json(await withSeats(courses));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single course
const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (course) {
            const [data] = await withSeats([course]);
            res.json(data);
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create course (admin only)
const createCourse = async (req, res) => {
    try {
        const { name, description, duration, fee, mode, seats, batchInfo } = req.body;

        const course = await Course.create({
            name,
            description,
            duration,
            fee,
            mode,
            seats: Number(seats) || 0,
            batchInfo,
            image: req.file ? req.file.path : undefined,
        });

        res.status(201).json(course);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update course (admin only)
const updateCourse = async (req, res) => {
    try {
        const { name, description, duration, fee, mode, seats, batchInfo } = req.body;

        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        course.name = name || course.name;
        course.description = description || course.description;
        course.duration = duration || course.duration;
        course.fee = fee || course.fee;
        course.mode = mode || course.mode;

        if (seats !== undefined) course.seats = Number(seats) || 0;
        if (batchInfo !== undefined) course.batchInfo = batchInfo;

        if (req.file) {
            course.image = req.file.path;
        }

        const updatedCourse = await course.save();
        res.json(updatedCourse);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete course (admin only)
const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        await course.deleteOne();
        res.json({ message: 'Course removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse,
};