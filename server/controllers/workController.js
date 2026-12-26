const Work = require('../models/Work');

// Get all completed works
const getWorks = async (req, res) => {
    try {
        const works = await Work.find({}).sort({ createdAt: -1 });
        res.json(works);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single work
const getWorkById = async (req, res) => {
    try {
        const work = await Work.findById(req.params.id);
        if (work) {
            res.json(work);
        } else {
            res.status(404).json({ message: 'Work not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create work (admin only)
const createWork = async (req, res) => {
    try {
        const { title, description, category } = req.body;

        if (!req.file) {
            return res.status(400).json({ message: 'Work image is required' });
        }

        const work = await Work.create({
            title,
            description,
            category,
            image: req.file.path,
        });

        res.status(201).json(work);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update work (admin only)
const updateWork = async (req, res) => {
    try {
        const { title, description, category } = req.body;

        const work = await Work.findById(req.params.id);
        if (!work) {
            return res.status(404).json({ message: 'Work not found' });
        }

        work.title = title || work.title;
        work.description = description || work.description;
        work.category = category || work.category;

        if (req.file) {
            work.image = req.file.path;
        }

        const updatedWork = await work.save();
        res.json(updatedWork);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete work (admin only)
const deleteWork = async (req, res) => {
    try {
        const work = await Work.findById(req.params.id);
        if (!work) {
            return res.status(404).json({ message: 'Work not found' });
        }

        await work.deleteOne();
        res.json({ message: 'Work removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getWorks,
    getWorkById,
    createWork,
    updateWork,
    deleteWork,
};