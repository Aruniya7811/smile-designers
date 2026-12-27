const jwt = require('jsonwebtoken');
const User = require('../models/User');

const getUserFromRequest = async (req) => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer')) return null;

    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return User.findById(decoded.id).select('-password');
};

const protect = async (req, res, next) => {
    let user;
    try {
        user = await getUserFromRequest(req);
    } catch (error) {
        return res.status(401).json({ message: 'Not authorized, token failed' });
    }

    if (!user) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }

    req.user = user;
    next();
};

// Login panni irundha user ah set pannum, illana guest ah vitturum
const optionalAuth = async (req, res, next) => {
    try {
        const user = await getUserFromRequest(req);
        if (user) req.user = user;
    } catch (error) {
        // Token thappa irundha guest ah treat pannum
    }
    next();
};

const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ message: 'Not authorized as admin' });
    }
};

module.exports = { protect, optionalAuth, admin };