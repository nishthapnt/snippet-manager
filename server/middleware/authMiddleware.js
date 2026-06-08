import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  try {
    // token comes in the header as: Authorization: Bearer <token>
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token, access denied' });
    }

    // strip "Bearer " prefix to get the actual token
    const token = authHeader.split(' ')[1];

    // verify signature and decode payload
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // attach user to request so route handlers can use it
    req.user = await User.findById(decoded.id).select('-password');// -password means we don't want to include the password field

    next(); // move on to the actual route handler

  } catch (error) {
    res.status(401).json({ message: 'Token invalid or expired' });
  }
};

// authController gives token to logged in user, authMiddleware checks that token on protected routes and gives access if valid.