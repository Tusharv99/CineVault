const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Movie = require("../models/Movie");

const generateToken = (id) => {
  const secret = process.env.JWT_SECRET || "cinevault_dev_secret";
  return jwt.sign({ id }, secret, { expiresIn: "7d" });
};

const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name,
  username: user.username,
  email: user.email,
  bio: user.bio,
  createdAt: user.createdAt,
});

// @desc    Register a new CineVault account
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res) => {
  try {
    const { name, username, email, password, bio } = req.body;

    if (!name || !username || !email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide name, username, email, and password" });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const normalizedUsername = username.toLowerCase().trim();

    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { username: normalizedUsername }],
    });

    if (existingUser) {
      const field =
        existingUser.email === normalizedEmail ? "Email" : "Username";
      return res
        .status(400)
        .json({ message: `${field} is already registered` });
    }

    const user = await User.create({
      name: name.trim(),
      username: normalizedUsername,
      email: normalizedEmail,
      password,
      bio: bio ? bio.trim() : "",
    });

    res.status(201).json({
      user: sanitizeUser(user),
      token: generateToken(user._id),
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const firstError = Object.values(error.errors)[0]?.message;
      return res.status(400).json({ message: firstError || error.message });
    }
    res.status(500).json({ message: "Server error during registration" });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { identifier, email, password } = req.body;
    const loginKey = (identifier || email || "").toLowerCase().trim();

    if (!loginKey || !password) {
      return res
        .status(400)
        .json({ message: "Please enter your email/username and password" });
    }

    const user = await User.findOne({
      $or: [{ email: loginKey }, { username: loginKey }],
    }).select("+password");

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
      user: sanitizeUser(user),
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error during login" });
  }
};

// @desc    Get current logged-in user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  try {
    const movieCount = await Movie.countDocuments({ user: req.user._id });
    res.json({
      user: sanitizeUser(req.user),
      movieCount,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

module.exports = { register, login, getMe };

