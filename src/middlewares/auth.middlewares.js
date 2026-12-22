const User = require("../models/auth.models");
const { verifyToken } = require("../utils/jwt.utils");



const protect = async (req, res, next) => {
  try {
    // Get token from cookies
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized"
      });
    }

    // Verify JWT token
    const decoded = verifyToken(token);

    // Find user in database
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User no longer exists"
      });
    }

    // Attach user details to request
    req.user = {
      id: user._id,
      name: user.name,
      email: user.email
    };

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
};

module.exports = {protect};