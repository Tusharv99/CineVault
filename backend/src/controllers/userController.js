const User = require("../models/User");
const Movie = require("../models/Movie");

// @desc    Search other users by username or display name
// @route   GET /api/users/search?q=
// @access  Private
const searchUsers = async (req, res) => {
  try {
    const q = (req.query.q || "").trim();
    const filter = { _id: { $ne: req.user._id } };

    if (q) {
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      filter.$or = [{ username: regex }, { name: regex }];
    }

    const users = await User.find(filter)
      .select("name username bio createdAt")
      .sort({ createdAt: -1 })
      .limit(24);

    const userIds = users.map((u) => u._id);

    const movieStats = await Movie.aggregate([
      { $match: { user: { $in: userIds } } },
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: "$user",
          movieCount: { $sum: 1 },
          previewPosters: { $push: "$imageUrl" },
        },
      },
      {
        $project: {
          movieCount: 1,
          previewPosters: { $slice: ["$previewPosters", 4] },
        },
      },
    ]);

    const statsMap = new Map(
      movieStats.map((item) => [item._id.toString(), item])
    );

    const results = users.map((u) => {
      const stat = statsMap.get(u._id.toString());
      return {
        _id: u._id,
        name: u.name,
        username: u.username,
        bio: u.bio,
        createdAt: u.createdAt,
        movieCount: stat ? stat.movieCount : 0,
        previewPosters: stat ? stat.previewPosters : [],
      };
    });

    res.json({ users: results });
  } catch (error) {
    res.status(500).json({ message: "Failed to search users" });
  }
};

// @desc    Get a user's public profile and their movie list
// @route   GET /api/users/:username
// @access  Private
const getUserProfileAndMovies = async (req, res) => {
  try {
    const username = req.params.username.toLowerCase().trim();
    const user = await User.findOne({ username }).select(
      "name username bio createdAt"
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const movies = await Movie.find({ user: user._id })
      .populate("user", "name username")
      .sort({ createdAt: -1 });

    res.json({
      profile: user,
      movies,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch user movie list" });
  }
};

module.exports = { searchUsers, getUserProfileAndMovies };

