import Wishlist from "../models/Wishlist.js";



// ✅ GET ALL
// export const getWishlist = async (req, res) => {
//   try {
//     const books = await Wishlist.find({ userId: req.user.id });
// res.json(books);
//    const newBook = new Wishlist({
//   userId: req.user.id,
//   title,
//   author,
//   genre,
//   coverImage,
// });
//     res.json(books);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

export const getWishlist = async (req, res) => {
  try {
    const books = await Wishlist.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ ADD BOOK
export const addWishlist = async (req, res) => {
  try {
    const { title, author, genre, coverImage } = req.body;

   const newBook = new Wishlist({
  userId: req.user.id,
  title,
  author,
  genre,
  coverImage,
});

    const saved = await newBook.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ DELETE BOOK
export const deleteWishlist = async (req, res) => {
  try {
    const book = await Wishlist.findOneAndDelete({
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