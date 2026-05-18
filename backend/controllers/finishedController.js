

import TBR from "../models/TBR.js";
import Finished from "../models/finishedModel.js"
import Reading from "../models/readingModel.js"

// MOVE BOOK: Reading/TBR → Finished
// export const finishBook = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { rating, notes } = req.body;

//     // 1. Find book in TBR
//     const book = await Reading.findById(id);

//     if (!book) {
//       return res.status(404).json({ message: "Book not found" });
//     }

//     // 2. Save to Finished collection
//     const finishedBook = await Finished.create({
//   userId: req.user.id,
//   title: book.title,
//   author: book.author,
//   coverImage: book.coverImage,
//   rating: rating || null,
//   notes: notes || "",
// });

//     // 3. Update TBR status (so it disappears from reading/tbr)

//     await TBR.findByIdAndDelete(req.params.id);
//     // await Reading.findByIdAndUpdate(id, { status: "Finished" });

//     res.status(200).json({
//       message: "Book moved to finished successfully",
//       data: finishedBook,
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

//add finished books

export const addFinishedBook = async (req, res) => {
  try {
    const { title, author, coverImage, rating, notes } = req.body;

    const newBook = await Finished.create({
      userId: req.user.id,
      title,
      author,
      coverImage,
      rating: rating || null,
      notes: notes || "",
      source: "manual",
    });

    res.status(201).json(newBook);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET all finished books
export const getFinishedBooks = async (req, res) => {
  try {
   const books = await Finished.find({ userId: req.user.id })
   
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE finished book
export const deleteFinishedBook = async (req, res) => {
  try {
    const book = await Finished.findOneAndDelete({
  _id: req.params.id,
  userId: req.user.id
});

if (!book) {
  return res.status(404).json({ message: "Book not found" });
}

res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE rating
export const updateRating = async (req, res) => {
  try {
    const { rating } = req.body;

    const updated = await Finished.findOneAndUpdate(
  { _id: req.params.id, userId: req.user.id },
  { rating },
  { new: true }
);
  

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// 🔥 ADD THIS (NEW FUNCTION - DO NOT REMOVE ANYTHING ABOVE)


