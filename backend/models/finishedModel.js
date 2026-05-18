import mongoose from "mongoose";

const finishedSchema = new mongoose.Schema(
  {

    userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  
    title: String,
    author: String,
    coverImage: String,
    rating: {
      type: Number,
      default: null,
    },
    notes: {
      type: String,
      default: "",
    },
    source: {
      type: String,
      default: "reading",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Finished", finishedSchema);