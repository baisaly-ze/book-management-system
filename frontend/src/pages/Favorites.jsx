import React, { useEffect, useState } from "react";
import API from "../api/axios";
import "../styles/TBR.css"; // reuse same UI
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Favorites = () => {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);

  // 🔥 SEARCH STATES (same as TBR)
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔥 MANUAL FORM
  const [showForm, setShowForm] = useState(false);
  const [manualBook, setManualBook] = useState({
    title: "",
    author: "",
    cover: "",
  });

  const FALLBACK =
    "https://dummyimage.com/128x180/1a1a1a/ffffff&text=No+Cover";

  // ✅ FETCH FAVORITES
  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const res = await API.get("/favorites");
      setBooks(res.data);
    } catch (err) {
      console.error("Fetch favorites error:", err);
    }
  };

  // 🔍 SEARCH (same as TBR)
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
        `https://www.googleapis.com/books/v1/volumes?q=${value}`
      );
      const data = await res.json();

      const books = data.items?.map((item) => ({
        title: item.volumeInfo.title,
        author: item.volumeInfo.authors?.[0] || "Unknown",
        cover: item.volumeInfo.imageLinks?.thumbnail,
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

  // ✅ ADD FROM SEARCH
  const addToFavorites = async (book) => {
    try {
      const res = await API.post("/favorites", {
        title: book.title,
        author: book.author,
        coverImage: book.cover || FALLBACK,
      });

      setBooks((prev) => [res.data, ...prev]);
      clearSearch();
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ MANUAL ADD
  const handleManualAdd = async () => {
    if (!manualBook.title.trim()) return;

    try {
      const res = await API.post("/favorites", {
        title: manualBook.title,
        author: manualBook.author,
        coverImage: manualBook.cover || FALLBACK,
      });

      setBooks((prev) => [res.data, ...prev]);

      setManualBook({ title: "", author: "", cover: "" });
      setShowForm(false);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ DELETE
  const removeBook = async (id) => {
    try {
      await API.delete(`/favorites/${id}`);
      setBooks((prev) => prev.filter((b) => b._id !== id));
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
          <h1>🤍 Favorites</h1>
          <p>“Books you truly loved.”</p>
          <span className="span-txt">Didn’t find what you searched for? </span>
          <button
            className="manual-btn"
            onClick={() => setShowForm(true)}
          >
            + Add Manually
          </button>
        </div>

        {/* SEARCH RESULTS */}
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

                    <button onClick={() => addToFavorites(book)}>
                      + Add to Favorites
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

        {/* COLLECTION */}
        <div className="tbr-section">
          <h3 className="section-title">Books Close to My Heart</h3>

          {books.length === 0 ? (
            <p className="empty">No favorites yet</p>
          ) : (
            <div className="grid">
              {books.map((book) => (
                <div key={book._id} className="book-card">

                  <img
                    src={book.coverImage || FALLBACK}
                    onError={(e) => (e.target.src = FALLBACK)}
                    alt=""
                  />

                  <h4>{book.title}</h4>
                  <p>{book.author}</p>

                  <div className="actions">
                    <button onClick={() => removeBook(book._id)}>
                      ✕
                    </button>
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

export default Favorites;