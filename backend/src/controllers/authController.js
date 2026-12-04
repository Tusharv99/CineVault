const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Movie = require("../models/Movie");
const RefreshToken = require("../models/RefreshToken");

const ACCESS_SECRET = () => process.env.JWT_SECRET || "cinevault_dev_secret";
const REFRESH_SECRET = () =>
  process.env.JWT_REFRESH_SECRET || "cinevault_refresh_dev_secret";
const ACCESS_EXPIRES_IN = () => process.env.JWT_ACCESS_EXPIRES_IN || "15m";
const REFRESH_EXPIRES_IN = () => process.env.JWT_REFRESH_EXPIRES_IN || "7d";
const REFRESH_COOKIE_NAME = "cinevault_refresh_token";
const REFRESH_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

const hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

const generateAccessToken = (id) =>
  jwt.sign({ id }, ACCESS_SECRET(), { expiresIn: ACCESS_EXPIRES_IN() });

const generateRefreshJwt = (id) =>
  jwt.sign({ id, jti: crypto.randomUUID() }, REFRESH_SECRET(), {
    expiresIn: REFRESH_EXPIRES_IN(),
  });

const getCookieOptions = () => {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    sameSite: isProd ? "none" : "lax",
    secure: isProd,
    path: "/api/auth",
    maxAge: REFRESH_MAX_AGE_MS,
  };
};

const clearRefreshCookie = (res) => {
  const { maxAge, ...clearOpts } = getCookieOptions();
  res.clearCookie(REFRESH_COOKIE_NAME, clearOpts);
};

const issueSessionTokens = async (user, res) => {
  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshJwt(user._id);

  await RefreshToken.create({
    user: user._id,
    tokenHash: hashToken(refreshToken),
    expiresAt: new Date(Date.now() + REFRESH_MAX_AGE_MS),
  });

  res.cookie(REFRESH_COOKIE_NAME, refreshToken, getCookieOptions());
  return { accessToken, refreshToken };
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

    const { accessToken, refreshToken } = await issueSessionTokens(user, res);

    res.status(201).json({
      user: sanitizeUser(user),
      token: accessToken,
      refreshToken,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const firstError = Object.values(error.errors)[0]?.message;
      return res.status(400).json({ message: firstError || error.message });
    }
    res.status(500).json({ message: "Server error during registration" });
  }
};

// @desc    Authenticate user & get access + refresh tokens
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

    const { accessToken, refreshToken } = await issueSessionTokens(user, res);

    res.json({
      user: sanitizeUser(user),
      token: accessToken,
      refreshToken,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error during login" });
  }
};

// @desc    Rotate refresh token and issue a new access token
// @route   POST /api/auth/refresh
// @access  Public (requires valid refresh token cookie or body)
const refreshAccessToken = async (req, res) => {
  try {
    const incomingToken =
      req.cookies?.[REFRESH_COOKIE_NAME] || req.body?.refreshToken;

    if (!incomingToken) {
      return res.status(401).json({ message: "Refresh token missing" });
    }

    let decoded;
    try {
      decoded = jwt.verify(incomingToken, REFRESH_SECRET());
    } catch {
      clearRefreshCookie(res);
      return res
        .status(401)
        .json({ message: "Invalid or expired refresh token" });
    }

    const storedToken = await RefreshToken.findOne({
      tokenHash: hashToken(incomingToken),
    });

    // If token is missing or already revoked, reject (and revoke all user tokens on reuse)
    if (!storedToken || storedToken.revokedAt || storedToken.expiresAt <= new Date()) {
      if (storedToken?.revokedAt) {
        await RefreshToken.updateMany(
          { user: decoded.id, revokedAt: null },
          { revokedAt: new Date() }
        );
      }
      clearRefreshCookie(res);
      return res
        .status(401)
        .json({ message: "Refresh token is no longer valid" });
    }

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      clearRefreshCookie(res);
      return res.status(401).json({ message: "User not found" });
    }

    // Revoke the used refresh token and issue a fresh pair (rotation)
    storedToken.revokedAt = new Date();
    await storedToken.save();

    const { accessToken, refreshToken } = await issueSessionTokens(user, res);

    res.json({
      user: sanitizeUser(user),
      token: accessToken,
      refreshToken,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to refresh access token" });
  }
};

// @desc    Revoke refresh token & clear session cookie
// @route   POST /api/auth/logout
// @access  Public
const logout = async (req, res) => {
  try {
    const incomingToken =
      req.cookies?.[REFRESH_COOKIE_NAME] || req.body?.refreshToken;

    if (incomingToken) {
      await RefreshToken.findOneAndUpdate(
        { tokenHash: hashToken(incomingToken), revokedAt: null },
        { revokedAt: new Date() }
      );
    }

    clearRefreshCookie(res);
    res.json({ message: "Signed out successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to sign out cleanly" });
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

module.exports = {
  register,
  login,
  refreshAccessToken,
  logout,
  getMe,
};
