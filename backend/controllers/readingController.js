// import TBR from "../models/TBR.js";
// import Finished from "../models/finishedModel.js";

// // MOVE BOOK: Reading/TBR → Finished
// export const finishBook = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { rating, notes } = req.body;

//     // 🔥 FIX: fetch from TBR (not Reading)
//     const book = await TBR.findById(id);

//     if (!book) {
//       return res.status(404).json({ message: "Book not found" });
//     }

//     const finishedBook = new Finished({
//       title: book.title,
//       author: book.author,

//       // 🔥 FIX COVER FIELD MAPPING
//   //  coverImage: book.coverImage || book.cover,

//   coverImage: book.coverImage || book.cover || "",

//       rating: rating || null,
//       notes: notes || "",
//       source: "tbr",
//       finishedAt: new Date(),
//     });

//     await finishedBook.save();

//     // remove from TBR
//     await TBR.findByIdAndDelete(id);

//     res.status(200).json({
//       message: "Book moved to finished",
//       data: finishedBook,
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


import TBR from "../models/TBR.js";
import Finished from "../models/finishedModel.js";

// MOVE BOOK: Reading → Finished
export const finishBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, notes } = req.body;

    // 🔥 find ONLY reading book
    const book = await TBR.findOne({
      _id: id,
      userId: req.user.id,
      status: "Reading",
    });

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    const finishedBook = new Finished({
      userId: req.user.id,
      title: book.title,
      author: book.author,
      coverImage: book.coverImage || "",
      rating: rating || null,
      notes: notes || "",
      source: "reading",
      finishedAt: new Date(),
    });

    await finishedBook.save();

    // 🔥 delete from TBR
    await TBR.findByIdAndDelete(id);

    res.status(200).json({
      message: "Book moved to finished",
      data: finishedBook,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};