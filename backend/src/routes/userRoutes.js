const express = require("express");
const {
  searchUsers,
  getUserProfileAndMovies,
} = require("../controllers/userController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.get("/search", searchUsers);
router.get("/:username", getUserProfileAndMovies);

module.exports = router;

