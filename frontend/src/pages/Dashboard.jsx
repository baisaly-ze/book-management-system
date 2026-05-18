import React, { useEffect, useState } from "react";
import "../styles/Dashboard.css";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
// import PickRead from "../components/PickRead";
// import AIChatbotPanel from "../components/AIChatbotPanel";
// import CurrentlyReading from "../components/CurrentlyReading";

const Dashboard = () => {
  const navigate = useNavigate();

  const { setUser: setAuthUser } = useContext(AuthContext);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setAuthUser(null);
    navigate("/login");
  };

  const [user, setUser] = useState(null);
  const [books, setBooks] = useState([]);
  const [readingBooks, setReadingBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [finishedBooks, setFinishedBooks] = useState([]);
  const [wishlistBooks, setWishlistBooks] = useState([]);
  const [favoriteBooks, setFavoriteBooks] = useState([]);
  const [isPicking, setIsPicking] = useState(false);
  const [pickedBook, setPickedBook] = useState(null);

  // ⭐ Goal edit states
  const [editingGoal, setEditingGoal] = useState(false);
  const [tempGoal, setTempGoal] = useState(12);

  // ✅ FETCH USER
  const fetchUser = async () => {
    try {
      const res = await API.get("/user/me");
      setUser(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // BOOKS
  const fetchBooks = async () => {
    try {
      const res = await API.get("/tbr");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchReading = async () => {
    try {
      const res = await API.get("/reading");
      setReadingBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchFinished = async () => {
    try {
      const res = await API.get("/finished");
      setFinishedBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchWishlist = async () => {
    try {
      const res = await API.get("/wishlist");
      setWishlistBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchFavorites = async () => {
    try {
      const res = await API.get("/favorites");
      setFavoriteBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchBooks();
    fetchReading();
    fetchFinished();
    fetchWishlist();
    fetchFavorites();
  }, []);

  // 📌 Dynamic yearly goal
  const YEARLY_GOAL = user?.yearlyGoal || 12;

 
  // 🎯 PICK WITH AI EFFECT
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

// 🔄 RESET
const resetPicker = () => {
  setPickedBook(null);
  setIsPicking(false);
};

// ▶ START READING (cleaned)
const handleStartReading = async (book) => {
  try {
    await API.put(`/tbr/${book._id}/start`);

    await fetchBooks();
    await fetchReading();

    setPickedBook(null);

    // better UX than alert (optional)
    console.log("Moved to Currently Reading 📖");

  } catch (err) {
    console.error(err);
  }
};

  // COUNTS
  const counts = {
    TBR: books.filter(b => !b.status || b.status === "TBR").length,
    Wishlist: wishlistBooks.length,
    Reading: readingBooks.length,
    Finished: finishedBooks.length,
    Favorites: favoriteBooks.length,
  };

  // PROGRESS
  const goalProgress = Math.min((counts.Finished / YEARLY_GOAL) * 100, 100);
  const goalLeft = Math.max(YEARLY_GOAL - counts.Finished, 0);

  const avgRating = finishedBooks.length
    ? (
        finishedBooks.reduce((sum, b) => sum + (Number(b.rating) || 0), 0) /
        finishedBooks.length
      ).toFixed(1)
    : null;

  // const handleFinish = async (id) => {
  //   const rating = prompt("Rate the book (1-5):");
  //   const notes = prompt("Any notes about the book?");

  //   try {
  //     await API.post(`/reading/finish/${id}`, { rating, notes });

  //     fetchBooks();
  //     fetchReading();
  //     fetchFinished();
  //   } catch (err) {
  //     console.error(err);
  //   }
  // };

  // ⭐ SAVE GOAL

const handleFinish = async (id) => {
  let rating = prompt("Rate the book (1-5):");

  if (
    rating === null ||
    rating.trim() === "" ||
    isNaN(rating) ||
    Number(rating) < 1 ||
    Number(rating) > 5
  ) {
    alert("Please enter a valid rating between 1 and 5.");
    return;
  }

  const notes = prompt("Any notes about the book?");

  try {
    await API.post(`/reading/finish/${id}`, {
      rating,
      notes,
    });

    fetchBooks();
    fetchReading();
    fetchFinished();

  } catch (err) {
    console.error(err);
  }
};


  const updateGoal = async () => {
    try {
      const res = await API.put("/user/goal", {
        yearlyGoal: tempGoal,
      });

      setUser(res.data);
      setEditingGoal(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard-bg">
      <div className="bg-zoom"></div>
      <div className="overlay"></div>

      {/* <Navbar type="home" /> */}

      <Navbar showHomeButton />

      <div className="dashboard-content">

        {/* ⭐ EDIT GOAL MODAL */}
        {editingGoal && (
          <div className="goal-modal">
            <div className="goal-box">
              <h3>Edit Yearly Goal</h3>

              <input
                type="number"
                value={tempGoal}
                onChange={(e) => setTempGoal(e.target.value)}
              />

              <div className="goal-actions">
                <button onClick={updateGoal}>Save</button>
                <button onClick={() => setEditingGoal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* CARDS */}
        <div className="cards-container">

          {/* TBR CARD */}
          <div className="card" onClick={() => navigate("/tbr")}>
            <div className="card-accent-line card-accent-amber"></div>

            <p className="card-label">TBR</p>
            <h2 className="card-big-num">{counts.TBR}</h2>
            <p className="card-sub">books waiting</p>

            <div className="card-divider" />

            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <p className="card-stat-label">yearly goal</p>

              <span className="pen"
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                   e.preventDefault();
                  e.stopPropagation();
                  setTempGoal(YEARLY_GOAL);
                  setEditingGoal(true);
                }}
              >
                ✏️
              </span>
            </div>

            <div className="card-progress-track">
              <div
                className="card-progress-fill card-progress-amber"
                style={{ width: `${goalProgress}%` }}
              />
            </div>

            <div className="card-stat-row">
              <div className="card-stat">
                <span className="card-stat-num">{counts.Finished}</span>
                <span className="card-stat-lbl">read</span>
              </div>

              <div className="card-stat">
                <span className="card-stat-num">{YEARLY_GOAL}</span>
                <span className="card-stat-lbl">goal</span>
              </div>

              <div className="card-stat">
                <span className="card-stat-num">{goalLeft}</span>
                <span className="card-stat-lbl">to go</span>
              </div>
            </div>
          </div>


          {/* Wishlist */}
          <div className="card" onClick={() => navigate("/wishlist")}>
            <div className="card-accent-line card-accent-purple"></div>
            <p className="card-label">Wishlist</p>
            <h2 className="card-big-num">{counts.Wishlist}</h2>
            <p className="card-sub">books saved</p>
            <div className="card-divider" />
            <p className="card-stat-label">want to read</p>
            <div className="card-stat-row" style={{ marginTop: "auto" }}>
              <div className="card-stat">
                <span className="card-stat-num">{counts.TBR}</span>
                <span className="card-stat-lbl">in TBR</span>
              </div>
              <div className="card-stat">
                <span className="card-stat-num">{counts.Reading}</span>
                <span className="card-stat-lbl">reading</span>
              </div>
            </div>
          </div>

          {/* Finished */}
          <div className="card" onClick={() => navigate("/finished")}>
            <div className="card-accent-line card-accent-teal"></div>
            <p className="card-label">Finished</p>
            <h2 className="card-big-num">{counts.Finished}</h2>
            <p className="card-sub">books read</p>
            <div className="card-divider" />
            <p className="card-stat-label">progress this year</p>
            <div className="card-progress-track">
              <div className="card-progress-fill card-progress-teal" style={{ width: `${goalProgress}%` }} />
            </div>
            <div className="card-stat-row">
              <div className="card-stat">
                <span className="card-stat-num">{goalProgress.toFixed(0)}%</span>
                <span className="card-stat-lbl">of goal</span>
              </div>
              {avgRating && (
                <div className="card-stat">
                  <span className="card-stat-num">{avgRating}★</span>
                  <span className="card-stat-lbl">avg rating</span>
                </div>
              )}
            </div>
          </div>

          {/* Favorites */}
          <div className="card" onClick={() => navigate("/favorites")}>
            <div className="card-accent-line card-accent-coral"></div>
            <p className="card-label">Favorites</p>
            <h2 className="card-big-num">{counts.Favorites}</h2>
            <p className="card-sub">all-time picks</p>
            <div className="card-divider" />
            <p className="card-stat-label">top rated</p>
            <div className="card-spine-row">
              {[...Array(Math.min(counts.Favorites, 6))].map((_, i) => (
                <div key={i} className={`card-spine card-spine-${i % 4}`} />
              ))}
            </div>
            {avgRating && (
              <div className="card-stat-row">
                <div className="card-stat">
                  <span className="card-stat-num">{avgRating}★</span>
                  <span className="card-stat-lbl">avg rating</span>
                </div>
              </div>
            )}
          </div>

        </div>

        <div className="bottom-section">

  {/* 📖 CURRENTLY READING */}
  <div className="panel">
    <h3>📖 Currently Reading</h3>

{loading ? (
  <p>Loading...</p>
) : readingBooks.length > 0 ? (

  <div className="reading-grid">
    {readingBooks.map((book) => (
      <div key={book._id} className="current-reading-card">

        <img
          src={book.coverImage || "https://dummyimage.com/128x180/1a1a1a/ffffff&text=No+Cover"}
          alt={book.title}
          className="current-book-cover"
        />

        <div>
          <p className="book-title">{book.title}</p>
          <p className="book-author">{book.author}</p>

          <button
            className="finish-btn"
            onClick={() => handleFinish(book._id)}
          >
            🏁 Finish
          </button>
        </div>

      </div>
    ))}
  </div>

) : (
  <p className="empty">No books currently reading</p>
)}


  </div>

  {/* 🎯 PICK NEXT READ */}
 

<div className="panel pick-panel">
  <h3 className="panel-title">⭐ Pick your next read</h3>

  {isPicking ? (
    <div className="picker-loading">

      <div className="spinner"></div>

      <p className="ai-thinking">🤖 Thinking...</p>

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
        <p className="empty-sub">No books in TBR</p>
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
        <p className="book-title">{pickedBook.title}</p>
        <p className="book-author">{pickedBook.author}</p>

        <p className="from-tbr">From TBR</p>

        <div className="pick-actions">

          <button
            className="finish-btn"
            onClick={() => handleStartReading(pickedBook)}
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


  <div className="panel">
  <h3>🤖 AI Chatbot</h3>

  <div className="ai-coming-card">

    <div className="ai-blur-overlay"></div>

    <div className="ai-content">
      <p className="ai-title">AI Reading Assistant</p>
      <p className="ai-text">
        Get smart book recommendations & insights
      </p>

      <button className="coming-btn" disabled>
        🚀 Coming Soon
      </button>
    </div>

  </div>
</div>



</div>

      </div>
    // </div>
  );
};

export default Dashboard;
