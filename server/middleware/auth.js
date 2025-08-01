/*const jwt = require('jsonwebtoken');

module.exports = (requiredRoles = []) => (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.sendStatus(401);
  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    if (requiredRoles.length && !requiredRoles.includes(user.role)) {
      return res.sendStatus(403);
    }
    req.user = user;
    next();
  } catch (err) {
    res.sendStatus(403);
  }
};
*/
/*const jwt = require('jsonwebtoken');

module.exports = (requiredRoles = []) => (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.sendStatus(401);

  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    if (requiredRoles.length && !requiredRoles.includes(user.role)) {
      return res.sendStatus(403);
    }
    req.user = user;
    next();
  } catch (err) {
    res.sendStatus(403);
  }
};
*/
const jwt = require('jsonwebtoken');

/**
 * Middleware to verify JWT and optionally restrict access by user roles
 * @param {Array} requiredRoles - Array of roles allowed (e.g., ['admin', 'doctor'])
 */
module.exports = (requiredRoles = []) => {
  return (req, res, next) => {
    const authHeader = req.headers.authorization;

    // 🛑 No token provided
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authorization token missing or malformed' });
    }

    const token = authHeader.split(' ')[1];

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // ✅ Role-based access control
      if (requiredRoles.length > 0 && !requiredRoles.includes(decoded.role)) {
        return res.status(403).json({ message: 'Access denied: insufficient permissions' });
      }

      req.user = decoded; // attach user info to request
      next();
    } catch (err) {
      console.error('❌ Invalid token:', err.message);
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
  };
};

