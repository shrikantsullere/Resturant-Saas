const pool = require('../database/connection');

const requireSuperAdmin = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    // Role check: either user.role_name is 'superadmin' or is_super_admin flag is true.
    const userRole = (req.user.role_name || '').toLowerCase().trim();
    if (userRole === 'superadmin' || req.user.is_super_admin) {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: 'Forbidden: Super Admin access required'
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server Error verifying permissions' });
  }
};

module.exports = {
  requireSuperAdmin
};
