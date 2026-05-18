
// import { useNavigate } from "react-router-dom";
// import "../styles/Login.css";
// import { useContext, useState } from "react";
// import { AuthContext } from "../context/AuthContext";
// import API from "../api/axios";

// const Login = () => {
//   const navigate = useNavigate();
//   const [setUser] = useContext(AuthContext)

//   const [form, setform]= useState({
//     email: "",
//     password: ""
//   })

//   const handlechnage =(e)=>{
//     setform({...form, [e.target.name]: e.target.value})
//   }

//   const handleSubmit = async (e)=>{
//     e.preventDefault()

//     try {
//       const res = await API.post("/auth/login", form)
//       setUser(res.data.user)
//       navigate("/dashboard")
//     } catch (error) {
//       alert(err.response?.data?.message || "Login failed");
//     }
//   }

//   return (
//     <div className="login-container">


//        <div className="grain-overlay"></div> 
//        <div className="ambient-glow"></div>


//       <div className="login-wrapper">

//         <div className="login-left">
//           <h1>Welcome Back, Reader</h1>
//           <p>Step back into your stories.</p>
//         </div>

//         <div className="login-right">
//           <div className="login-card">

//             <h2>Login</h2>

//             <form onSubmit={handleSubmit}>
//               <input type="email" placeholder="Email" onChange={handlechnage} required />
//               <input type="password" placeholder="Password" onChange={handlechnage} required />

//               <button type="submit">Enter Library</button>
//             </form>

//             <p className="switch-text">
//               Don’t have an account?{" "}
//               <span onClick={() => navigate("/signup")}>
//                 Sign up
//               </span>
//             </p>

//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Login;




import { useNavigate } from "react-router-dom";
import "../styles/Login.css";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../api/axios";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";

const Login = () => {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", form);

      setUser(res.data.user);
      localStorage.setItem("token", res.data.token); // ✅ important

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

const handleGoogleLogin = async () => {
  try {
    const result = await signInWithPopup(auth, provider);

    const user = result.user;

    // send to backend
    const res = await API.post("/auth/google", {
      name: user.displayName,
      email: user.email,
      photo: user.photoURL,
    });

    localStorage.setItem("token", res.data.token);

    setUser(res.data.user);

    navigate("/dashboard");

  } catch (error) {
    console.error(error);
    alert("Google Login Failed");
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
    Readora
  </div>
  </nav>

      <div className="login-wrapper">

        <div className="login-left">
          <h1>Welcome Back, Reader</h1>
          <p>Step back into your stories.</p>
        </div>

        <div className="login-right">
          <div className="login-card">

            <h2>Login</h2>

           <form onSubmit={handleSubmit}>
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

  <button type="submit">
    Enter Library
  </button>

  <button
    type="button"
    className="google-btn"
    onClick={handleGoogleLogin}
  >
    Continue with Google
  </button>
</form>
            <p className="switch-text">
              Don’t have an account?{" "}
              <span onClick={() => navigate("/signup")}>
                Sign up
              </span>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;