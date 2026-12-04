const Movie = require("../models/Movie");

// @desc    Get all movies added by the logged-in user (recent first)
// @route   GET /api/movies
// @access  Private
const getMyMovies = async (req, res) => {
  try {
    const { genre, q } = req.query;
    const filter = { user: req.user._id };

    if (genre && genre !== "All") {
      filter.genre = { $regex: `^${genre.trim()}$`, $options: "i" };
    }

    if (q && q.trim()) {
      const regex = new RegExp(q.trim(), "i");
      filter.$or = [
        { title: regex },
        { director: regex },
        { actor: regex },
        { genre: regex },
      ];
    }

    const movies = await Movie.find(filter)
      .populate("user", "name username")
      .sort({ createdAt: -1 });

    res.json({ movies });
  } catch (error) {
    res.status(500).json({ message: "Failed to load movies" });
  }
};

// @desc    Add a new movie to the logged-in user's list
// @route   POST /api/movies
// @access  Private
const addMovie = async (req, res) => {
  try {
    const {
      title,
      imageUrl,
      actor,
      director,
      releaseYear,
      genre,
      description,
      myRating,
    } = req.body;

    if (
      !title ||
      !imageUrl ||
      !actor ||
      !director ||
      !releaseYear ||
      !genre ||
      !description ||
      myRating === undefined ||
      myRating === null ||
      myRating === ""
    ) {
      return res.status(400).json({
        message:
          "All fields are required: title, imageUrl, actor, director, releaseYear, genre, description, and myRating",
      });
    }

    const parsedRating = Number(myRating);
    if (!Number.isInteger(parsedRating) || parsedRating < 1 || parsedRating > 10) {
      return res.status(400).json({
        message: "myRating must be a whole number between 1 and 10",
      });
    }

    const movie = await Movie.create({
      user: req.user._id,
      title: title.trim(),
      imageUrl: imageUrl.trim(),
      actor: actor.trim(),
      director: director.trim(),
      releaseYear: Number(releaseYear),
      genre: genre.trim(),
      description: description.trim(),
      myRating: parsedRating,
    });

    const populated = await movie.populate("user", "name username");
    res.status(201).json({ movie: populated });
  } catch (error) {
    if (error.name === "ValidationError") {
      const firstError = Object.values(error.errors)[0]?.message;
      return res.status(400).json({ message: firstError || error.message });
    }
    res.status(500).json({ message: "Failed to add movie" });
  }
};

// @desc    Update a movie owned by the logged-in user
// @route   PUT /api/movies/:id
// @access  Private
const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    if (movie.user.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to edit this movie" });
    }

    const updatableFields = [
      "title",
      "imageUrl",
      "actor",
      "director",
      "releaseYear",
      "genre",
      "description",
      "myRating",
    ];

    updatableFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        movie[field] =
          field === "releaseYear" || field === "myRating"
            ? Number(req.body[field])
            : String(req.body[field]).trim();
      }
    });

    const updated = await movie.save();
    const populated = await updated.populate("user", "name username");
    res.json({ movie: populated });
  } catch (error) {
    if (error.name === "ValidationError") {
      const firstError = Object.values(error.errors)[0]?.message;
      return res.status(400).json({ message: firstError || error.message });
    }
    res.status(500).json({ message: "Failed to update movie" });
  }
};

// @desc    Delete a movie owned by the logged-in user
// @route   DELETE /api/movies/:id
// @access  Private
const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    if (movie.user.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this movie" });
    }

    await movie.deleteOne();
    res.json({ message: "Movie removed from your vault", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete movie" });
  }
};

// @desc    Get single movie details
// @route   GET /api/movies/:id
// @access  Private
const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id).populate(
      "user",
      "name username"
    );
    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }
    res.json({ movie });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch movie details" });
  }
};

module.exports = {
  getMyMovies,
  addMovie,
  updateMovie,
  deleteMovie,
  getMovieById,
};

