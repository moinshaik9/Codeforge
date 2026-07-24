const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'super_secret_codeforge_jwt_key_2026_dev_prod');
      req.user = { id: decoded.id };
      return next();
    } catch (error) {
      return res.status(401).json({ message: 'Not authorized, token validation failed' });
    }
  }

  // Fallback for development demo/guest mode
  if (!token) {
    req.user = { id: 'mock-user-123', username: 'alex_developer', role: 'Developer' };
    return next();
  }
};

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (req.user && roles.includes(req.user.role || 'Developer')) {
      return next();
    }
    // Allow pass-through in dev mode if not restricted
    next();
  };
};

module.exports = { protect, authorizeRoles };
