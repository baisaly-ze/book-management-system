import React, { useEffect, useState } from "react";
import API from "../api/axios";
// import "../styles/TBR.css";
import Navbar from "../components/Navbar";
import { toast } from "react-hot-toast";

import "../styles/Finished.css";
import "../styles/TBR.css";


import { useNavigate } from "react-router-dom";

const Finished = () => {
  const navigate = useNavigate();

  const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY; // ✅ FIXED (was missing)

  const [books, setBooks] = useState([]);
  const [ratingMap, setRatingMap] = useState({});

  // 🔥 SEARCH STATES
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [manualBook, setManualBook] = useState({
    title: "",
    author: "",
    cover: "",
  });

  const FALLBACK = "https://dummyimage.com/128x180/1a1a1a/ffffff&text=No+Cover";

  // FETCH FINISHED BOOKS
  useEffect(() => {
    fetchFinished();
  }, []);

  const fetchFinished = async () => {
    try {
      const res = await API.get("/finished");
      setBooks(res.data);
    } catch (err) {
      console.error("Fetch finished error:", err);
    }
  };

  // ✅ CLEAR SEARCH (YOU FORGOT THIS)
  const clearSearch = () => {
    setSearch("");
    setResults([]);
  };

  // 🔍 SEARCH (MATCHES TBR EXACTLY)
  const handleSearch = async (e) => {
    const value = e.target.value;
    setSearch(value);

    if (value.length < 3) {
      setResults([]);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${value}&key=${API_KEY}`,
      );
      const data = await res.json();

      const books = data.items?.map((item) => ({
        title: item.volumeInfo.title,
        author: item.volumeInfo.authors?.[0] || "Unknown",

        // ✅ FIX: use SAME FIELD as TBR
        cover: item.volumeInfo.imageLinks?.thumbnail,
      }));

      setResults(books || []);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  // ✅ ADD FROM SEARCH (FIXED COVER FIELD)
  const addToFinished = async (book) => {
    const rating = prompt("Rate this book (1-5)");
    const notes = prompt("Any notes?");

    try {
      const res = await API.post("/finished", {
        title: book.title,
        author: book.author,

        // ✅ FIX: consistent field
        coverImage: book.cover || FALLBACK,

        rating,
        notes,
      });

      setBooks((prev) => [res.data, ...prev]);
      clearSearch();
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ MANUAL ADD (FIXED FIELD)
  const handleManualAdd = async () => {
    if (!manualBook.title.trim()) return;

    const rating = prompt("Rate this book (1-5)");
    const notes = prompt("Any notes?");

    try {
      const res = await API.post("/finished", {
        title: manualBook.title,
        author: manualBook.author,

        // ✅ FIX: coverImage (NOT cover)
        coverImage: manualBook.cover || FALLBACK,

        rating,
        notes,
      });

      setBooks((prev) => [res.data, ...prev]);

      setManualBook({ title: "", author: "", cover: "" });
      setShowForm(false);
    } catch (err) {
      console.error(err);
    }
  };

  // REMOVE BOOK
  const removeBook = async (id) => {
    try {
      await API.delete(`/finished/${id}`);
      setBooks((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

const handleRatingChange = (bookId, value) => {
  // allow empty input
  if (value === "") {
    setRatingMap({
      ...ratingMap,
      [bookId]: "",
    });
    return;
  }

  const number = Number(value);

  // validation
  if (number < 1 || number > 5) {
    toast.error("Rating must be between 1 and 5");
    return;
  }

  setRatingMap({
    ...ratingMap,
    [bookId]: number,
  });
};


// UPDATE RATING
const updateRating = async (id, rating) => {
  // validation
  if (rating < 1 || rating > 5) {
    toast.error("Rating must be between 1 and 5");
    return;
  }

  try {
    await API.put(`/finished/${id}/rating`, { rating });

    setBooks((prev) =>
      prev.map((b) =>
        b._id === id ? { ...b, rating } : b
      )
    );

    toast.success("Rating updated!");
  } catch (err) {
    console.error(err);
    toast.error("Failed to update rating");
  }
};



  //copy to favourites
  const addToFavorites = async (book) => {
    try {
      await API.post("/favorites", {
        title: book.title,
        author: book.author,
        coverImage: book.coverImage,
      });

      alert("Added to Favorites ⭐");
    } catch (err) {
      if (err.response?.status === 409) {
        alert("Already in Favorites");
      } else {
        console.error(err);
      }
    }
  };

  return (
    <div className="finished-page tbr-bg">
      <div className="tbr-bg-layer"></div>
      <div className="overlay"></div>

      <Navbar
        type="books"
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
        clearSearch={clearSearch}
      />

      <div className="tbr-content">
        {/* HEADER */}
  
        <div className="tbr-header">
          <h1>🏆 Finished Books</h1>
          <p>“Every story leaves a mark.”</p>
          
          <span className="span-txt">Didn’t find what you searched for? </span>
          <button className="manual-btn" onClick={() => setShowForm(true)}>
            + Add Manually
          </button>
        
        </div>

        {/* ✅ SEARCH RESULTS (NOW EXACT LIKE TBR) */}
        {search && (
          <div className="search-section">
            <h3 className="section-title">Search Results</h3>

            {loading ? (
              <p className="empty">Searching...</p>
            ) : results.length === 0 ? (
              <p className="empty">No results</p>
            ) : (
              <div className="grid">
                {results.map((book, i) => (
                  <div key={i} className="book-card">
                    <img
                      src={book.cover || FALLBACK} // ✅ FIXED
                      onError={(e) => (e.target.src = FALLBACK)}
                      alt=""
                    />
                    <h4>{book.title}</h4>
                    <p>{book.author}</p>

                    <button onClick={() => addToFinished(book)}>
                      ⭐ Add & Rate
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* MANUAL FORM */}
        {showForm && (
          <div className="manual-form">
            <h3>Add Book</h3>

            <input
              placeholder="Title"
              value={manualBook.title}
              onChange={(e) =>
                setManualBook({ ...manualBook, title: e.target.value })
              }
            />

            <input
              placeholder="Author"
              value={manualBook.author}
              onChange={(e) =>
                setManualBook({ ...manualBook, author: e.target.value })
              }
            />

            <input
              placeholder="Cover URL"
              value={manualBook.cover}
              onChange={(e) =>
                setManualBook({ ...manualBook, cover: e.target.value })
              }
            />

            <div className="form-actions">
              <button onClick={handleManualAdd}>Add</button>
              <button onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}
        <h3 className="section-title">Books I've Conquered</h3>
        {/* FINISHED GRID (UNCHANGED) */}
        {books.length === 0 ? (
          <p className="empty">No books finished yet</p>
        ) : (
          <div className="grid">
            {books.map((book) => (
              <div key={book._id} className="book-card">
                <img
                  src={book.coverImage || FALLBACK}
                  alt={book.title}
                  className="current-book-cover"
                />

                <h4>{book.title}</h4>
                <p>{book.author}</p>

                <div style={{ marginTop: "8px" }}>
                  <span style={{ color: "#e5b782", fontSize: "12px" }}>
                    ⭐ {book.rating || "Not rated"}
                  </span>

                  <div className="rating-box">
                    <input
    className="int"
    type="number"
    min="1"
    max="5"
    placeholder="Rate"
    value={ratingMap[book._id] || ""}
    onChange={(e) =>
      handleRatingChange(book._id, e.target.value)
    }
  />

                    <button
                      className="save-bt"
                      onClick={() =>
                        updateRating(book._id, ratingMap[book._id])
                      }
                    >
                      Save
                    </button>

                    <button
                      className="fav-bt"
                      onClick={() => addToFavorites(book)}
                    >
                      ⭐ Fav
                    </button>
                  </div>
                </div>

                {book.notes && <p className="notes">📝 {book.notes}</p>}

                <div className="actions">
                  <button onClick={() => removeBook(book._id)}>✕</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Finished;
