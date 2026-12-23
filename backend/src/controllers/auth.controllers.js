
const User = require("../models/auth.models");
const bcrypt = require("bcryptjs");

const { generateToken } = require("../utils/jwt.utils");

const {
  setTokenCookie,
  clearTokenCookie
} = require("../utils/cookies.utils");

// Send authentication response
const sendToken = (user, res, statusCode, message) => {
  const token = generateToken(user._id);

  setTokenCookie(res, token);

  res.status(statusCode).json({
    success: true,
    message,
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    }
  });
};

// REGISTER
exports.registerUserController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    sendToken(user, res, 201, "Registration successful");

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// LOGIN
exports.loginUserController = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    sendToken(user, res, 200, "Login successful");

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// CURRENT USER
exports.retrieveUserController = async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user
  });
};

// LOGOUT
exports.removeUserController = (req, res) => {
  clearTokenCookie(res);

  res.status(200).json({
    success: true,
    message: "Logged out successfully"
  });
};
