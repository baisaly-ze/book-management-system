import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import TBR from "./pages/TBR";
import Finished from "./pages/Finished";
import { Toaster } from "react-hot-toast";
import Wishlist from "./pages/Wishlist";
import Favorites from "./pages/Favorites";

function App() {
  return (

    <Router>

      <Toaster position="top-right" />
      <Routes>
  
        {/* Landing Page */}
        <Route path="/" element={<Home />} />

        {/* Future Routes (you'll build later) */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />

         <Route path="/tbr" element={<TBR />} />
         <Route path="/finished" element={<Finished />} />
         <Route path="/wishlist" element={<Wishlist />} />
         <Route path="/favorites" element={<Favorites />} />

      </Routes>
    </Router>
  );
}

export default App;