const rateLimit = require("express-rate-limit");

// General API rate limiter across all /api routes
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 150,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many requests from this IP, please try again after 15 minutes.",
  },
});

// Strict rate limiter for login and registration endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message:
      "Too many authentication attempts from this IP, please try again after 15 minutes.",
  },
});

// Rate limiter for refresh token rotation endpoint
const refreshLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many token refresh requests, please sign in again shortly.",
  },
});

module.exports = {
  apiLimiter,
  authLimiter,
  refreshLimiter,
};
