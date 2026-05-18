import mongoose from "mongoose";

const readingSchema = new mongoose.Schema(
  {
    userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

    title: String,
    author: String,
    coverImage: String,
    status: {
      type: String,
      default: "reading",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Reading", readingSchema);