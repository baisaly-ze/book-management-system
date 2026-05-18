import mongoose from "mongoose";

const favoritesSchema = new mongoose.Schema(
  {
    userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
    title: {
      type: String,
      required: true,
    },
    author: String,
    genre: String,
    coverImage: String,
    rating: Number,
    notes: String,
  },
  { timestamps: true }
);

export default mongoose.model("Favorites", favoritesSchema);