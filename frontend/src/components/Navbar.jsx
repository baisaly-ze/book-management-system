import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = ({ search, setSearch, handleSearch, showHomeButton}) => {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  // ✅ LOGOUT LOGIC
  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* TOP ROW */}
      <div className="nav-top">
        <div className="logo" onClick={() => navigate("/dashboard")}>
           Readora 
        </div>

       
      </div>

      {/* 🔍 SEARCH (ONLY IF PROVIDED) */}
      {handleSearch && (
        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Find a book to add..."
            value={search}
            onChange={handleSearch}
            className="search-bar"
          />

          {search && (
            <span className="clear-btn" onClick={() => setSearch("")}>
              ✕
            </span>
          )}
        </div>
        
      )}
     <div className="nav-buttons">

  {showHomeButton && (
    <button
      className="home-btn"
      onClick={() => navigate("/")}
    >
      Home
    </button>
  )}

  <button className="logout-btn" onClick={handleLogout}>
    Logout
  </button>

</div>
    </nav>
  );
};

export default Navbar;


