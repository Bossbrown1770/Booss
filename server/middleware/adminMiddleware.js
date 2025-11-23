// Middleware to check if user is admin
// Admin status is sent via x-admin-access header from frontend
module.exports = function (req, res, next) {
  const adminAccess = req.header('x-admin-access');
  
  if (adminAccess !== 'true') {
    return res.status(403).json({ msg: 'Admin access required' });
  }
  
  next();
};

