import Favorites from "../models/Favourites.js";

// ✅ GET ALL
export const getFavorites = async (req, res) => {
  try {
    const books = await Favorites.find({ userId: req.user.id })
  .sort({ createdAt: -1 });

    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ ADD BOOK (WITH DUPLICATE PROTECTION)
export const addFavorite = async (req, res) => {
  try {
    const { title, author, genre, coverImage, rating, notes } = req.body;

    // 🔥 DUPLICATE CHECK
   const existing = await Favorites.findOne({
  userId: req.user.id,
  title,
  author
});

    if (existing) {
      return res.status(400).json({ message: "Already in favorites" });
    }

    const newBook = new Favorites({
  userId: req.user.id,
  title,
  author,
  genre,
  coverImage,
  rating,
  notes,
});

    const saved = await newBook.save();
    res.status(201).json(saved);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ DELETE
export const deleteFavorite = async (req, res) => {
  try {
    const book = await Favorites.findOneAndDelete({
  _id: req.params.id,
  userId: req.user.id
});

if (!book) {
  return res.status(404).json({ message: "Book not found" });
}

res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};