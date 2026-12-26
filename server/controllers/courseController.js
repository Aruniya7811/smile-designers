const Course = require('../models/Course');

// Get all courses
const getCourses = async (req, res) => {
    try {
        const courses = await Course.find({}).sort({ createdAt: -1 });
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single course
const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (course) {
            res.json(course);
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
        const { name, description, duration, fee, mode } = req.body;

        const course = await Course.create({
            name,
            description,
            duration,
            fee,
            mode,
            image: req.file ? `/uploads/${req.file.filename}` : undefined,
        });

        res.status(201).json(course);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update course (admin only)
const updateCourse = async (req, res) => {
    try {
        const { name, description, duration, fee, mode } = req.body;

        const course = await Course.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        course.name = name || course.name;
        course.description = description || course.description;
        course.duration = duration || course.duration;
        course.fee = fee || course.fee;
        course.mode = mode || course.mode;

        if (req.file) {
            course.image = `/uploads/${req.file.filename}`;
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