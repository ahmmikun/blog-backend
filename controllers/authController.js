// controllers/authController.js

const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

// 🔐 Generate JWT token for a user
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "7d", // token valid for 7 days
  });
};

// ✅ SIGNUP Controller
// @route   POST /api/auth/signup
const signup = async (req, res) => {
  const { name, email, password } = req.body;

  // 🔍 Validate input
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    // 🔍 Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already in use" });
    }

    // 🔐 Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // 👤 Create new user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // 🎟 Generate JWT token
    const token = generateToken(user._id);

    // ✅ Respond with user info and token
    res.status(201).json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (error) {
    // 🛑 Handle server errors
    res.status(500).json({ message: "Signup failed", error: error.message });
  }
};

// ✅ LOGIN Controller
// @route   POST /api/auth/login
const login = async (req, res) => {
  const { email, password } = req.body;

  // 🔍 Validate input
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    // 🔍 Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // 🔐 Compare entered password with stored hash
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // 🎟 Generate JWT token
    const token = generateToken(user._id);

    // ✅ Respond with user info and token
    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (error) {
    // 🛑 Handle server errors
    res.status(500).json({ message: "Login failed", error: error.message });
  }
};

module.exports = { signup, login };
