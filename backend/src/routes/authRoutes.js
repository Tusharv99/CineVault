const express = require("express");
const {
  register,
  login,
  refreshAccessToken,
  logout,
  getMe,
} = require("../controllers/authController");
const { protect } = require("../middleware/auth");
const {
  authLimiter,
  refreshLimiter,
} = require("../middleware/rateLimiter");

const router = express.Router();

router.post("/register", authLimiter, register);
router.post("/login", authLimiter, login);
router.post("/refresh", refreshLimiter, refreshAccessToken);
router.post("/logout", logout);
router.get("/me", protect, getMe);

module.exports = router;
