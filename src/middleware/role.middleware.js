/**
 * Role-based authorization middleware
 * Higher-order function that returns middleware
 * Checks if user role is in allowed roles
 * Returns 403 if not authorized, otherwise calls next()
 * 
 * @param {...string} roles - Allowed roles (e.g., 'admin', 'manager', 'worker')
 * @returns {Function} Express middleware function
 */
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    try {
      // Check if user is authenticated
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required',
        });
      }

      // Check if user role is in allowed roles
      if (!roles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: `Access denied. This resource requires one of the following roles: ${roles.join(', ')}`,
          requiredRoles: roles,
          userRole: req.user.role,
        });
      }

      // User is authorized
      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Authorization check failed',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
    }
  };
};

module.exports = authorizeRoles;
