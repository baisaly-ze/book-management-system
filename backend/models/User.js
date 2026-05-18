import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    yearlyGoal: {
      type: Number,
      default: 12,
    },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
