import mongoose from "mongoose";

const wishlistSchema = new mongoose.Schema(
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
  },
  { timestamps: true }
);

export default mongoose.model("Wishlist", wishlistSchema);