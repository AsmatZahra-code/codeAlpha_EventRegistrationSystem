const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.requireAuth = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.sendStatus(401);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    next();
  } catch {
    res.sendStatus(401);
  }
};

exports.requireOrganizer = (req, res, next) => {
  if (!req.user?.isOrganizer) return res.status(403).send('Organizer only');
  next();
};
