import User from "../models/User.js";
import TBR from "../models/TBR.js";
import Wishlist from "../models/Wishlist.js";
import Favourites from "../models/Favourites.js";
import finished from "../models/finishedModel.js";



export const deleteUser = async (req, res) => {
  try {
    const userId = req.user.id;

    // delete user
    await User.findByIdAndDelete(userId);

    // delete all related data
    await TBR.deleteMany({ userId });
    await Wishlist.deleteMany({ userId });
    await Favourites.deleteMany({ userId });
    await Finished.deleteMany({ userId });

    res.json({ message: "User and all data deleted" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateGoal = async (req, res) => {
  try {
    const { yearlyGoal } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { yearlyGoal },
      { new: true }
    );

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};