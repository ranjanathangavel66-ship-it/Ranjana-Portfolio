
import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";

const skills = [
  "Python",
  "Java",
  "HTML",
  "CSS",
  "JavaScript",
  "React"
];

const personalProjects = [
  {
    name: "BrandGuard AI",
    description: "AI-based brand governance project.",
    technologies: "HTML, CSS, JavaScript",
    link: "https://ranjanathangavel66-ship-it.github.io/Brandguard--AI/"
  },
  {
    name: "StudyMate AI",
    description: "A learning assistant for students.",
    technologies: "HTML, CSS, JavaScript",
    link: "https://ranjanathangavel66-ship-it.github.io/StudyMate-AI/"
  },
  {
    name: "SmartSpend AI",
    description: "Financial assistant prototype for small businesses.",
    technologies: "HTML, CSS, JavaScript",
    link: "https://ranjanathangavel66-ship-it.github.io/SmartSpend-AI/"
  }
];

const companyProjects = [
  {
    name: "Project 1 – Portfolio Website",
    description:
      "A personal portfolio website showcasing my profile, technical skills and projects.",
    technologies: "React, JavaScript, CSS",
    link: "https://ranjana-portfolio-coral.vercel.app/"
  },
  {
    name: "Project 2 – ShopSphere",
    description:
      "A responsive e-commerce website with product browsing, category filters, search, cart and wishlist features.",
    technologies: "HTML, CSS, JavaScript, DummyJSON API",
    link: "https://ranjanathangavel66-ship-it.github.io/ShopSphere/"
  }
];

function SkillCard({ skill }) {
  return <div className="card">{skill}</div>;
}

function ProjectCard({ project }) {
  return (
    <div className="card project-card">
      <h2>{project.name}</h2>
      <p>{project.description}</p>
      <p>
        <strong>Technologies:</strong> {project.technologies}
      </p>
      <a href={project.link} target="_blank" rel="noreferrer">
        View Project →
      </a>
    </div>
  );
}

function HomePage() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.title = "Ranjana | Portfolio";
  }, []);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <nav>
        <h2>Ranjana T.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <Link to="/contact">Contact</Link>

          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </nav>

      <section id="home" className="home">
        <p className="welcome">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hello, I'm <span>Ranjana T</span>
        </h1>

        <h2>ECE Engineering Student</h2>

        <p>Learning technology and building projects.</p>

        <a className="btn" href="#projects">
          Explore My Work
        </a>
      </section>

      <section id="about">
        <h1>About Me</h1>

        <p>
          I am a second-year B.E. Electronics and Communication Engineering
          student at V.S.B Engineering College, Karur.
        </p>

        <p>Graduation Year: 2029</p>
        <p>Career Interest: Semiconductor Engineering</p>
      </section>

      <section id="skills">
        <h1>My Skills</h1>

        <div className="cards">
          {skills.map((skill) => (
            <SkillCard key={skill} skill={skill} />
          ))}
        </div>
      </section>

      <section id="projects">
        <h1>My Personal Projects</h1>

        <div className="cards">
          {personalProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <section id="company-projects">
        <h1>AEX Xenora Technologies</h1>
        <p>Internship – Assigned Projects</p>

        <div className="cards">
          {companyProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <footer>
        © 2026 Ranjana T. All Rights Reserved.
      </footer>
    </div>
  );
}

function ContactPage() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    document.title = "Contact | Ranjana";
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    alert("Thank you! Your message has been submitted.");
    setMessage("");
  }

  return (
    <div className="app">
      <nav>
        <h2>Ranjana T.</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
        </div>
      </nav>

      <section id="contact">
        <h1>Contact Me</h1>

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />

          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
          />

          <button type="submit">Send Message</button>
        </form>

        <p>
          GitHub:{" "}
          <a
            href="https://github.com/ranjanathangavel66-ship-it"
            target="_blank"
            rel="noreferrer"
          >
            ranjanathangavel66-ship-it
          </a>
        </p>
      </section>

      <footer>
        © 2026 Ranjana T. All Rights Reserved.
      </footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/contact" element={<ContactPage />} />
    </Routes>
  );
}

export default App;
