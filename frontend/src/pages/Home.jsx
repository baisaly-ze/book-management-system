import { useContext, useEffect, useRef, useState } from "react";
import "../styles/Home.css";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";


// const {user}= useContext(AuthContext)

const Home = () => {
  const navigate = useNavigate();
  const [text, setText] = useState("");
   const { user } = useContext(AuthContext);
  const hasRun = useRef(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

//     // TYPEWRITER
//     const fullText = "Dearest Gentle Reader,";
// let index = 0;

// const type = () => {
//   setText(fullText.slice(0, index));
//   index++;

//   if (index <= fullText.length) {
//     setTimeout(type, 100);
//   } else {
//     setTimeout(() => {
//       const style = document.createElement("style");
//       style.innerHTML = `.type-text::after { display: none; }`;
//       document.head.appendChild(style);

//       triggerFadeAnimations();
//     }, 1000);
//   }
// };

// setTimeout(type, 800);

//     function triggerFadeAnimations() {
//       const line1 = document.querySelector(".line-1");
//       const line2 = document.querySelector(".line-2");
//       const btn = document.querySelector(".cta-btn");

//       setTimeout(() => line1?.classList.add("visible"), 200);
//       setTimeout(() => line2?.classList.add("visible"), 1200);
//       setTimeout(() => btn?.classList.add("visible"), 2200);
//     }

  
// TYPEWRITER
const fullText = "Dearest Gentle Reader,";
let index = 0;

const typeSpeed = 70; // ⚡ faster typing

const type = () => {
  setText(fullText.slice(0, index));
  index++;

  if (index <= fullText.length) {
    setTimeout(type, typeSpeed);
  } else {
    // small pause after typing finishes (feels natural but faster)
    setTimeout(() => {
      const style = document.createElement("style");
      style.innerHTML = `.type-text::after { display: none; }`;
      document.head.appendChild(style);

      triggerFadeAnimations();
    }, 300);
  }
};

// reduced initial delay (feels more responsive)
setTimeout(type, 300);


// FADE ANIMATIONS
function triggerFadeAnimations() {
  const line1 = document.querySelector(".line-1");
  const line2 = document.querySelector(".line-2");
  const btn = document.querySelector(".cta-btn");

  setTimeout(() => line1?.classList.add("visible"), 150);
  setTimeout(() => line2?.classList.add("visible"), 700);
  setTimeout(() => btn?.classList.add("visible"), 1200);
}





// PARTICLES (same logic)
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width, height;
    let particles = [];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    }

    window.addEventListener("resize", resize);
    resize();

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vy = -(Math.random() * 0.15 + 0.05);
        this.vx = (Math.random() - 0.5) * 0.1;

        this.size = Math.random() * 2.5 + 0.5;

        const colors = [
          "rgba(229, 183, 130, 0.4)",
          "rgba(255, 220, 150, 0.3)",
          "rgba(255, 255, 255, 0.2)",
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];

        this.angle = Math.random() * Math.PI * 2;
        this.angleSpeed = Math.random() * 0.005 + 0.002;
      }

      update() {
        this.y += this.vy;
        this.angle += this.angleSpeed;
        this.x += Math.sin(this.angle) * 0.3;

        if (this.y < -10) {
          this.y = height + 10;
          this.x = Math.random() * width;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      const count = Math.min(window.innerWidth / 15, 60);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(animate);
    }

    initParticles();
    animate();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);


  useEffect(() => {
  // Lock scroll on home page only
  document.body.style.overflow = 'hidden';

  return () => {
    // Restore scroll for all other pages
    document.body.style.overflow = '';
  };
}, []);

  return (
    <>
    <div className="home-page">
      <div className="home-bg-image"></div>
      <div className="grain-overlay"></div>
      <canvas ref={canvasRef} id="particles-canvas"></canvas>
      <div className="ambient-glow"></div>

      {/* <nav className="navbar">
        <div className="logo">Book Tracker</div>
        <button className="login-btn"><a href="/login">Login</a></button>
      </nav> */}

      <nav className="navbar">
  <div
    className="logo"
    onClick={() => navigate("/")}
    style={{ cursor: "pointer" }}
  >
    Readora 
  </div>

  {user ? (
    <button
      className="login-btn"
      onClick={() => navigate("/dashboard")}
    >
      Dashboard
    </button>
  ) : (
    <button
      className="login-btn"
      onClick={() => navigate("/login")}
    >
      Login
    </button>
  )}
</nav>

      <main className="hero">
        <div className="hero-content">
          <h1 className="greeting type-text">{text}</h1>

          <p className="fade-up line-1">
            one cannot help but wonder…
          </p>

          <p className="fade-up line-2">
            how many stories have you loved, and how many still await your touch?
          </p>

          <button
  className="cta-btn fade-scale"
  onClick={() => navigate(user ? "/dashboard" : "/login")}
>
  Discover Your Library
</button>
        </div>
      </main>
      </div>
    </>
  );
};

export default Home;