
import "./App.css";

// Section CSS files
import "./components/Projects.css";
import "./components/Education.css";
import "./components/Experience.css";
import "./components/Certifications.css";

// Components
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

import { Typewriter } from "react-simple-typewriter";

function App() {
  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">
          Malathi<span>.</span>
        </h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-btn">
          Let's Talk ↗
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">

          <p className="welcome">
            ✨ WELCOME TO MY PORTFOLIO
          </p>

          <h1>
            Hi, I'm <span>Malathi</span>
          </h1>

          <h2>
            I'm a{" "}
            <span className="gradient-text">
              <Typewriter
                words={[
                  "MERN Stack Developer",
                  "React Developer"
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={40}
                delaySpeed={2000}
              />
            </span>
          </h2>

          <p className="description">
            I build modern, responsive and interactive
            web applications using MongoDB, Express,
            React and Node.js. Passionate about creating
            beautiful digital experiences.
          </p>

          {/* Hero Buttons */}
          <div className="hero-buttons">

            <a href="#projects" className="primary-btn">
              Explore My Work ↗
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>

            <a
  href={`${import.meta.env.BASE_URL}Resume.pdf`}
  download="Malathi_Resume.pdf"
  className="secondary-btn"
>
  Download Resume ↓
</a>

          </div>

          {/* Social Links */}
          <div className="social-links">

            <a
              href="https://github.com/Malathi2307"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/malathi-s"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

          </div>

        </div>

        {/* Profile Image */}
        <div className="hero-image">
          <div className="image-circle">

            <img
              src="/profile.jpg"
              alt="Malathi - MERN Stack Developer"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "50%",
                display: "block"
              }}
            />

          </div>

          <div className="floating-card">
            💻 Full Stack Developer
          </div>

        </div>
      </section>

      {/* Portfolio Sections */}
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Certifications />
      <Contact />

      {/* Footer */}
      <footer>
        © 2026 Malathi. All Rights Reserved.
      </footer>

    </div>
  );
}

export default App;
