import React, { useState, useEffect } from "react";
import API from "../api/axios";

const PickRead = ({ fetchBooks, fetchReading }) => {

  const [books, setBooks] = useState([]);
//   const [readingBooks, setReadingBooks] = useState([]);
//   const [finishedBooks, setFinishedBooks] = useState([]);
//   const [loading, setLoading] = useState(true);

  const [isPicking, setIsPicking] = useState(false);
  const [pickedBook, setPickedBook] = useState(null);

//   const fetchBooks = async () => {
//     try {
//       const res = await API.get("/tbr");
//       setBooks(res.data);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchReading = async () => {
//     try {
//       const res = await API.get("/reading");
//       setReadingBooks(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchFinished = async () => {
//     try {
//       const res = await API.get("/finished");
//       setFinishedBooks(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchBooks();
//     fetchReading();
//     fetchFinished();
//   }, []);

  const pickRandomBook = () => {
    if (!books.length) return;

    setIsPicking(true);

    setTimeout(() => {
      const random =
        books[Math.floor(Math.random() * books.length)];

      setPickedBook(random);
      setIsPicking(false);
    }, 1800);
  };

  const resetPicker = () => {
    setPickedBook(null);
    setIsPicking(false);
  };

  const handleStartReading = async (book) => {
    try {
      await API.put(`/tbr/${book._id}/start`);

      await fetchBooks();
      await fetchReading();

      setPickedBook(null);

      console.log("Moved to Currently Reading 📖");

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="panel pick-panel">

      <h3 className="panel-title">
        ⭐ Pick your next read
      </h3>

      {isPicking ? (

        <div className="picker-loading">

          <div className="spinner"></div>

          <p className="ai-thinking">
            🤖 Thinking...
          </p>

          <div className="shimmer-card"></div>

        </div>

      ) : !pickedBook ? (

        <div className="picker-empty">

          <div className="plus-circle">+</div>

          <p className="empty-text">
            Not sure what to read next? Let us pick from your TBR.
          </p>

          <button
            className="pick-btn"
            onClick={pickRandomBook}
            disabled={!books.length}
          >
            Pick for me
          </button>

          {!books.length && (
            <p className="empty-sub">
              No books in TBR
            </p>
          )}

        </div>

      ) : (

        <div className="current-reading-card">

          <img
            src={
              pickedBook.coverImage ||
              "https://dummyimage.com/128x180/1a1a1a/ffffff&text=No+Cover"
            }
            alt={pickedBook.title}
            className="current-book-cover"
          />

          <div>

            <p className="book-title">
              {pickedBook.title}
            </p>

            <p className="book-author">
              {pickedBook.author}
            </p>

            <p className="from-tbr">
              From TBR
            </p>

            <div className="pick-actions">

              <button
                className="finish-btn"
                onClick={() =>
                  handleStartReading(pickedBook)
                }
              >
                ▶ Start Reading
              </button>

              <button
                className="pick-btn"
                onClick={pickRandomBook}
              >
                🔄 Pick Again
              </button>

              <button
                className="cancel-btn"
                onClick={resetPicker}
              >
                ✕
              </button>

            </div>

          </div>

        </div>
      )}
    </div>
  );
};

export default PickRead;