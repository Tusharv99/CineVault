const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Movie title is required"],
      trim: true,
      maxlength: [150, "Title cannot exceed 150 characters"],
    },
    imageUrl: {
      type: String,
      required: [true, "Poster image URL is required"],
      trim: true,
    },
    actor: {
      type: String,
      required: [true, "Actor name(s) is required"],
      trim: true,
      maxlength: [200, "Actor field cannot exceed 200 characters"],
    },
    director: {
      type: String,
      required: [true, "Director name is required"],
      trim: true,
      maxlength: [120, "Director name cannot exceed 120 characters"],
    },
    releaseYear: {
      type: Number,
      required: [true, "Release year is required"],
      min: [1888, "Release year must be 1888 or later"],
      max: [2100, "Release year is invalid"],
    },
    genre: {
      type: String,
      required: [true, "Genre is required"],
      trim: true,
      maxlength: [60, "Genre cannot exceed 60 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    myRating: {
      type: Number,
      required: [true, "My rating is required"],
      min: [1, "Rating must be at least 1 star"],
      max: [10, "Rating cannot exceed 10 stars"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Movie", movieSchema);

