import React from "react";

const CurrentlyReading = ({
  loading,
  readingBooks,
  handleFinish,
}) => {
  return (
    <div className="panel">

      <h3>📖 Currently Reading</h3>

      {loading ? (

        <p>Loading...</p>

      ) : readingBooks.length > 0 ? (

        <div className="reading-grid">

          {readingBooks.map((book) => (

            <div
              key={book._id}
              className="current-reading-card"
            >

              <img
                src={
                  book.coverImage ||
                  "https://dummyimage.com/128x180/1a1a1a/ffffff&text=No+Cover"
                }
                alt={book.title}
                className="current-book-cover"
              />

              <div>

                <p className="book-title">
                  {book.title}
                </p>

                <p className="book-author">
                  {book.author}
                </p>

                <button
                  className="finish-btn"
                  onClick={() =>
                    handleFinish(book._id)
                  }
                >
                  🏁 Finish
                </button>

              </div>

            </div>
          ))}

        </div>

      ) : (

        <p className="empty">
          No books currently reading
        </p>

      )}

    </div>
  );
};

export default CurrentlyReading;