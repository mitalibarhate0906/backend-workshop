const jwt = require('jsonwebtoken');

/**
 * Authentication middleware to verify JWT from Authorization header.
 * Expected header: "Authorization: Bearer <token>"
 */
const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || req.headers.Authorization;

    if (!authHeader) {
      return res.status(401).json({ success: false, message: 'Token not provided' });
    }

    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return res.status(401).json({ success: false, message: 'Invalid Token' });
    }

    const token = parts[1];
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      // Fail closed if secret is not configured
      console.error('JWT_SECRET is not set in environment');
      return res.status(500).json({ success: false, message: 'Server configuration error' });
    }

    jwt.verify(token, secret, (err, decoded) => {
      if (err) {
        return res.status(401).json({ success: false, message: 'Invalid Token' });
      }

      // Attach decoded payload to req.user for downstream handlers
      req.user = decoded;
      next();
    });
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = authMiddleware;
