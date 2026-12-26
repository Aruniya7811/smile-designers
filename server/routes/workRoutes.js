const express = require('express');
const router = express.Router();
const {
    getWorks,
    getWorkById,
    createWork,
    updateWork,
    deleteWork,
} = require('../controllers/workController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../config/multerConfig');

router.get('/', getWorks);
router.get('/:id', getWorkById);
router.post('/', protect, admin, upload.single('image'), createWork);
router.put('/:id', protect, admin, upload.single('image'), updateWork);
router.delete('/:id', protect, admin, deleteWork);

module.exports = router;