import React, { useState, useEffect } from "react";
import API from "../api/axios";
import "../styles/TBR.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const TBR = () => {
  const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [tbrBooks, setTbrBooks] = useState([]);                              

  const [showForm, setShowForm] = useState(false);
  const [manualBook, setManualBook] = useState({
    title: "",
    author: "",
    genre: "",
    cover: "",
  });

  const FALLBACK = "https://dummyimage.com/128x180/1a1a1a/ffffff&text=No+Cover";


  useEffect(() => {
    fetchTBR();
  }, []);

  const fetchTBR = async () => {
    try {
      const res = await API.get("/tbr");

      setTbrBooks(
        res.data.filter((book) => book.status === "TBR" || !book.status),
      );
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  // 🔍 SEARCH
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
        cover: item.volumeInfo.imageLinks?.thumbnail,
        genre: item.volumeInfo.categories?.[0] || "Others",
      }));

      setResults(books || []);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  const clearSearch = () => {
    setSearch("");
    setResults([]);
  };

  // ✅ ADD BOOK (SEARCH)
  const addToTBR = async (book) => {
    try {
      const res = await API.post("/tbr", {
        title: book.title,
        author: book.author,
        genre: book.genre,

        // ✅ FIX: always send coverImage
        coverImage: book.cover || FALLBACK,

        status: "TBR",
      });

      setTbrBooks((prev) => [...prev, res.data]);
      clearSearch();
    } catch (err) {
      console.error("Add error:", err);
    }
  };

  // ✅ MANUAL ADD
  const handleManualAdd = async () => {
    if (!manualBook.title.trim()) return;

    try {
      const res = await API.post("/tbr", {
        title: manualBook.title,
        author: manualBook.author,
        genre: manualBook.genre,

        // ✅ FIX: send as coverImage (NOT cover)
        coverImage: manualBook.cover?.trim() || FALLBACK,

        status: "TBR",
      });

      setTbrBooks((prev) => [...prev, res.data]);

      setManualBook({ title: "", author: "", genre: "", cover: "" });
      setShowForm(false);
      clearSearch();
    } catch (err) {
      console.error("Manual add error:", err);
    }
  };

  // ✅ DELETE
  const removeBook = async (id) => {
    try {
      await API.delete(`/tbr/${id}`);
      setTbrBooks((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const startReading = async (id) => {
    try {
      await API.put(`/tbr/${id}/start`);

      fetchTBR();

      window.dispatchEvent(new Event("book-updated"));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="tbr-bg">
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
          <h1>📚 To Be Read</h1>
          <p>“Stories waiting to be discovered.”</p>
          <span className="span-txt">Didn’t find what you searched for? </span>
          <button
            className="manual-btn"
            onClick={() => {
              console.log("clicked");
              setShowForm(true);
            }}
          >
            + Add Manually
          </button>
        </div>

        {/* SEARCH */}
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
                      src={book.cover || FALLBACK}
                      onError={(e) => (e.target.src = FALLBACK)}
                      alt=""
                    />
                    <h4>{book.title}</h4>
                    <p>{book.author}</p>

                    <button onClick={() => addToTBR(book)}>+ Add to TBR</button>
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
                setManualBook({
                  ...manualBook,
                  title: e.target.value,
                })
              }
            />

            <input
              placeholder="Author"
              value={manualBook.author}
              onChange={(e) =>
                setManualBook({
                  ...manualBook,
                  author: e.target.value,
                })
              }
            />

            <input
              placeholder="Genre"
              value={manualBook.genre}
              onChange={(e) =>
                setManualBook({
                  ...manualBook,
                  genre: e.target.value,
                })
              }
            />

            <input
              placeholder="Cover URL"
              value={manualBook.cover}
              onChange={(e) =>
                setManualBook({
                  ...manualBook,
                  cover: e.target.value,
                })
              }
            />

            <div className="form-actions">
              <button onClick={handleManualAdd}>Add</button>
              <button onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* COLLECTION */}
        <div className="tbr-section">
          <h3 className="section-title">Books Waiting for Me</h3>

          {tbrBooks.length === 0 ? (
            <p className="empty">No books yet</p>
          ) : (
            <div className="grid">
              {tbrBooks.map((book) => (
                <div key={book._id} className="book-card">
                
                  <img
                    src={
                      book.coverImage || 
                      book.cover || // fallback for old data
                      FALLBACK
                    }
                    onError={(e) => (e.target.src = FALLBACK)}
                    alt=""
                  />

                  <h4>{book.title}</h4>
                  <p>{book.author}</p>

                  <div className="actions">
                    <button onClick={() => startReading(book._id)}>
                      📖 Start
                    </button>

                    <button onClick={() => removeBook(book._id)}>✕</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TBR;
