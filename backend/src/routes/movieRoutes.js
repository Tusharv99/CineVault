const express = require("express");
const {
  getMyMovies,
  addMovie,
  updateMovie,
  deleteMovie,
  getMovieById,
} = require("../controllers/movieController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.use(protect);

router.route("/").get(getMyMovies).post(addMovie);
router.route("/:id").get(getMovieById).put(updateMovie).delete(deleteMovie);

module.exports = router;

