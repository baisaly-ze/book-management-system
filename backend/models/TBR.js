
import mongoose from "mongoose";

const tbrSchema = new mongoose.Schema({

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

  
  status: {
    type: String,
    default: "TBR"
  }
}, { timestamps: true });

export default mongoose.model("TBR", tbrSchema);