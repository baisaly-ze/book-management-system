import TBR from "../models/TBR.js";
// import Reading from "../models/readingModel.js"

// GET ALL
// export const getTBR = async (req, res) => {
//   try {
//     const books = await TBR.find({
//       $or: [
//         { status: "TBR" },
//         { status: { $exists: false } }
//       ]
//     }).sort({ createdAt: -1 });

//     res.json(books); // 🔥 THIS WAS MISSING
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };


export const getTBR = async (req, res) => {
  try {
   const books = await TBR.find({
  userId: req.user.id,
  status: "TBR"
});


    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADD BOOK
export const addTBR = async (req, res) => {
  try {
    const { title, author, genre, coverImage } = req.body;

   const newBook = new TBR({
  userId: req.user.id,
  title,
  author,
  genre,
  coverImage,
  status: "TBR",
});

    const saved = await newBook.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// // DELETE BOOK
// export const deleteTBR = async (req, res) => {
//   try {
//     const book = await TBR.findOne({
//   _id: req.params.id,
//   userId: req.user.id
// });

//     await TBR.findByIdAndDelete(req.params.id);

//     res.json({ message: "Book deleted" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };


export const deleteTBR = async (req, res) => {
  try {
    const book = await TBR.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json({ message: "Book deleted" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// GET COUNT
export const getTBRCount = async (req, res) => {
  try {
    const count = await TBR.countDocuments({
      userId: req.user.id
    });

    res.json({ count }); // 🔥 REQUIRED

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// export const startReading = async (req, res) => {
//   try {
//     const book = await TBR.findOne({
//   _id: req.params.id,
//   userId: req.user.id
// });

//     if (!book) {
//       return res.status(404).json({ message: "Book not found" });
//     }

//     res.json(book);

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };


export const startReading = async (req, res) => {
  try {
    const book = await TBR.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id
      },
      { status: "Reading" },
      { new: true }
    );

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


//get reading books
export const getReadingBooks = async (req, res) => {
  try {
    const books = await TBR.find({
      userId: req.user.id,
      status: "Reading"
    });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

