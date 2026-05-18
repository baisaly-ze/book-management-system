// import { useNavigate } from "react-router-dom";
// import "../styles/Login.css"; // reuse same CSS
// import { useContext, useState } from "react";
// import { AuthContext } from "../context/AuthContext";
// import API from "../api/axios";

// const Signup = () => {
//   const navigate = useNavigate();
//   const { setUser }= useContext(AuthContext)

// const [form, setform] = useState({
//   name: "",
//   email: "",
//   password: ""
// })

// const handlechnage =(e)=>{
//   setform({...form, [e.target.name]: e.target.value})
// }

// const handleSubmit = async (e)=>{
//   e.preventDefault()

//   try {
//     const res = await API.post("/auth/register", form)
//     setUser(res.data)
//     navigate("/login")

//   } catch (error) {
//     alert(error.response?.data?.message || "Registration failed")
//   }
// }


//   return (
//     <div className="login-container">

//       <div className="login-wrapper">

//         <div className="login-left">
//           <h1>Begin Your Collection</h1>
//           <p>Your library starts with a single book.</p>
//         </div>

//         <div className="login-right">
//           <div className="login-card">

//             <h2>Sign Up</h2>

//             <form onSubmit={handleSubmit}>
//               <input type="text" placeholder="Full Name" onChange={handlechnage} required />
//               <input type="email" placeholder="Email" onChange={handlechnage} required />
//               <input type="password" placeholder="Password" onChange={handlechnage} required />

//               <button type="submit">Create Account</button>
//             </form>

//             <p className="switch-text">
//               Already have an account?{" "}
//               <span onClick={() => navigate("/login")}>
//                 Login
//               </span>
//             </p>

//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Signup;



import { useNavigate } from "react-router-dom";
import "../styles/Login.css";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../api/axios";

const Signup = () => {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/register", form);

      // optional: set user
      setUser(res.data);

      navigate("/login");

    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="login-container">
    <div className="grain-overlay"></div> 
      <div className="ambient-glow"></div>

  <nav className="navbar">
  <div
    className="logo"
    onClick={() => navigate("/")}
    style={{ cursor: "pointer" }}
  >
    Book Tracker
  </div>
  </nav>

      <div className="login-wrapper">

        <div className="login-left">
          <h1>Begin Your Collection</h1>
          <p>Your library starts with a single book.</p>
        </div>

        <div className="login-right">
          <div className="login-card">

            <h2>Sign Up</h2>

            <form onSubmit={handleSubmit}>
              <input 
                type="text" 
                name="name"
                placeholder="Full Name" 
                onChange={handleChange} 
                required 
              />

              <input 
                type="email" 
                name="email"
                placeholder="Email" 
                onChange={handleChange} 
                required 
              />

              <input 
                type="password" 
                name="password"
                placeholder="Password" 
                onChange={handleChange} 
                required 
              />

              <button type="submit">Create Account</button>
            </form>

            <p className="switch-text">
              Already have an account?{" "}
              <span onClick={() => navigate("/login")}>
                Login
              </span>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Signup;