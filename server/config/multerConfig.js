const multer = require('multer');
const path = require('path');
const cloudinary = require('./cloudinary');

const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb(new Error('Only images (jpeg, jpg, png, webp) are allowed'));
    }
};

const memoryUpload = multer({
    storage: multer.memoryStorage(),
    fileFilter: fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
});

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const uploadOnce = (buffer) =>
    new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder: 'smile-designers', timeout: 120000 },
            (error, result) => {
                if (error) return reject(error);
                resolve(result);
            }
        );
        stream.on('error', reject);
        stream.end(buffer);
    });

// Network drop aana 3 thadavai thirumba try pannum
const uploadToCloudinary = async (buffer, attempts = 3) => {
    let lastError;
    for (let i = 1; i <= attempts; i++) {
        try {
            return await uploadOnce(buffer);
        } catch (error) {
            lastError = error;
            console.log(`Cloudinary upload attempt ${i} failed: ${error.message}`);
            if (i < attempts) await sleep(1000 * i);
        }
    }
    throw lastError;
};

// Routes la upload.single('image') nu eppadi use pannirukkomo appadiye work aagum
const upload = {
    single: (fieldName) => [
        (req, res, next) => {
            memoryUpload.single(fieldName)(req, res, (err) => {
                if (err) {
                    return res.status(400).json({ message: err.message });
                }
                next();
            });
        },
        async (req, res, next) => {
            try {
                if (req.file) {
                    const result = await uploadToCloudinary(req.file.buffer);
                    req.file.path = result.secure_url;
                }
                next();
            } catch (error) {
                res.status(500).json({ message: `Image upload failed: ${error.message}` });
            }
        },
    ],
};

module.exports = upload;