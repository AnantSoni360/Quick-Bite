const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this resource. No authentication token provided.',
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'quickbite_super_secret_jwt_key_devops_2026');
    
    // Check if user is in database
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      // In mock/demo token mode, allow demo payload
      if (decoded.role) {
        req.user = decoded;
        return next();
      }
      return res.status(401).json({
        success: false,
        message: 'The user belonging to this token no longer exists.',
      });
    }

    if (user.status === 'Disabled') {
      return res.status(403).json({
        success: false,
        message: 'Your account has been deactivated by the administrator.',
      });
    }

    req.user = user;
    next();
  } catch (err) {
    // If it's a mock token for demo presentation
    if (token.startsWith('mock_jwt_token_for_')) {
      const role = token.includes('admin') ? 'admin' : 'customer';
      req.user = {
        _id: role === 'admin' ? 'admin_demo_id' : 'cust_demo_id',
        name: role === 'admin' ? 'QuickBite Admin' : 'Demo Customer',
        email: role === 'admin' ? 'admin@quickbite.io' : 'anurag@quickbite.io',
        role,
      };
      return next();
    }

    return res.status(401).json({
      success: false,
      message: 'Not authorized. Invalid or expired token.',
    });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({
    success: false,
    message: 'Access denied. Administrator privileges required.',
  });
};

const optionalAuth = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'quickbite_super_secret_jwt_key_devops_2026');
    const user = await User.findById(decoded.id).select('-password');
    if (user && user.status !== 'Disabled') {
      req.user = user;
    }
  } catch (err) {
    // Ignore invalid token in optional auth
  }
  next();
};

module.exports = { protect, adminOnly, optionalAuth };
