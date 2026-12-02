import { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaCodepen, FaInstagram } from "react-icons/fa";
import "./App.css";

export default function App() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "experience", "projects"];
      let current = "about";

      for (let section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="portfolio-container">
      {/* Sidebar Kiri - Sticky */}
      <aside className="sidebar">
        <div className="sidebar-content">
          {/* Header */}
          <div className="sidebar-header">
            <h1 className="name">Dio Hidian Sonjaya</h1>
            <p className="title">College Student</p>
          </div>

          {/* Bio Singkat */}
          <p className="bio">
            Coffee in one hand, ideas in the other ☕ — always learning, always
            growing, always ready for what's next!
          </p>

          {/* Navigation Menu */}
          <nav className="nav-menu">
            <ul>
              <li>
                <button
                  className={`nav-link ${activeSection === "about" ? "active" : ""}`}
                  onClick={() => scrollToSection("about")}
                >
                  About
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${activeSection === "experience" ? "active" : ""}`}
                  onClick={() => scrollToSection("experience")}
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${activeSection === "projects" ? "active" : ""}`}
                  onClick={() => scrollToSection("projects")}
                >
                  Certificates
                </button>
              </li>
            </ul>
          </nav>

          {/* Social Media Icons */}
          <div className="social-icons">
            <a
              href="https://github.com/diohidian"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/dio-hidian-sonjaya/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://codepen.io"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="CodePen"
            >
              <FaCodepen />
            </a>
            <a
              href="https://www.instagram.com/dio.sonjaya/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </aside>

      {/* Content Kanan - Scrollable */}
      <main className="content">
        {/* About Section */}
        <section id="about" className="section">
          <h2 className="section-title">About</h2>
          <div className="section-content">
            <p>
              I am an aspiring Informatics Engineer with a strong passion for
              technology, software development, and continuous learning. I am
              highly motivated to expand my knowledge, improve my technical
              skills, and stay up to date with the latest advancements in the
              field. I enjoy solving problems, learning new technologies, and
              turning ideas into practical solutions through hands-on projects.
            </p>
            <p>
              I have developed a solid foundation in programming, data analysis,
              and software development through academic projects and
              self-directed learning. I am a fast learner, adaptable, and enjoy
              collaborating with others to achieve shared goals. I believe that
              curiosity, consistency, and a willingness to learn are essential
              qualities for personal and professional growth.
            </p>
            <p>
              I am currently seeking internship opportunities where I can apply
              my skills in a professional environment while gaining valuable
              industry experience. I am eager to contribute to meaningful
              projects, take on new challenges, and continuously improve as a
              future IT professional. With a strong work ethic, a positive
              attitude, and a commitment to excellence, I am ready to make a
              valuable contribution to any team.
            </p>
          </div>
        </section>

        {/* Projects Section */}
        <section id="experience" className="section">
          <h2 className="section-title">Projects</h2>
          <div className="section-content">
            <div className="experience-item">
              <h3>
                Full Stack Web Developer{" "}
                <span className="highlight">@ Budget Tracker</span>
              </h3>
              <p className="period">Apr 2026 - May 2026</p>
              <ul>
                <li>Build and developed page with implementation EJS</li>
                <li>Using JavaScript as a programming language</li>
                <li>Implementation of CRUD</li>
                <li>
                  The REST API implementation allows communication between the
                  client and server.
                </li>
                <li>Interactive UI using Bootstrap and other frameworks</li>
                <li>accessing a button with jQuery</li>
                <li>utilizing PostgreSQL as the database system</li>
                <a
                  href="https://budgettracker-development.up.railway.app/"
                  className="btn btn-primary"
                >
                  View Project
                </a>

                <a
                  style={{ marginLeft: "20px" }}
                  href="https://github.com/diohidian/BudgetTracker"
                  className="btn btn-primary"
                >
                  View Github
                </a>
              </ul>
            </div>

            <div className="experience-item">
              <h3>
                Machine Learning Engineer{" "}
                <span className="highlight">
                  @ Clustering and Classification
                </span>
              </h3>
              <p className="period">May 2026 - Jun 2026</p>
              <ul>
                <li>
                  Manipulated, cleaned, and analyzed datasets using Pandas.
                </li>
                <li>
                  Performed numerical computations and data processing with
                  NumPy.
                </li>
                <li>
                  Designed informative data visualizations using Matplotlib and
                  Seaborn.
                </li>
                <li>
                  Utilized Python as the primary programming language for data
                  analysis and development.
                </li>
                <li>
                  Saved and managed machine learning models using Joblib for
                  efficient model persistence and deployment.
                </li>
                <a
                  href="https://github.com/diohidian/clustering_classification"
                  className="btn btn-primary"
                >
                  View Github
                </a>
              </ul>
            </div>
          
            <div className="experience-item">
              <h3>
                Web Company Profile{" "}
                <span className="highlight">
                  @ Rumah Makan Alamanda
                </span>
              </h3>
              <p className="period">May 2026 - Jun 2026</p>
              <ul>
                <li>
                  Developed a restaurant ordering web application with Next.js.
                </li>
                <li>
                  implemented global state management using React Context.
                </li>
                <li>
                  Created unit tests with Jest to ensure core feature reliability.
                </li>
                <li>
                  Built responsive and reusable React components.
                </li>
                <a
                  href="https://alamanda.store/"
                  className="btn btn-primary"
                >
                  View Project
                </a>

                <a
                  style={{ marginLeft: "20px" }}
                  href="https://github.com/diohidian/alamanda-order-app"
                  className="btn btn-primary"
                >
                  View Github
                </a>
                
              </ul>
            </div>

            <div className="experience-item">
              <h3>
                Full Stack Web Developer{" "}
                <span className="highlight">
                  @ Management Product App
                </span>
              </h3>
              <p className="period">Nov 2026 - Des 2026</p>
              <ul>
                <li>
                  Developed a management web application with Laravel.
                </li>
                <li>
                  Using Blade as a templating engine for dynamic content rendering.
                </li>
                <li>
                  Created Upload Image feature for product management.
                </li>
                <li>
                 Implemented relational database management with MySQL for efficient data storage and retrieval.
                </li>
                <a
                  href="https://manageapplaravel-production.up.railway.app/"
                  className="btn btn-primary"
                >
                  View Project
                </a>

                <a
                  style={{ marginLeft: "20px" }}
                  href="https://github.com/diohidian/manageapp_laravel"
                  className="btn btn-primary"
                >
                  View Github
                </a>
                
              </ul>
            </div>

          </div>
        </section>

        {/* Certificates Section */}
        <section id="projects" className="section">
          <h2 className="section-title">Certificates</h2>
          <div className="section-content">
            <div className="project-item">
              <h3>Full Stack Web Developer - Binar Academy</h3>
              <p className="tech-stack">
                <span className="badge">JavaScript</span>
                <span className="badge">Node.js</span>
                <span className="badge">React</span>
                <span className="badge">Express</span>
                <span className="badge">PostgreSQL</span>
                <span className="badge">REST API</span>
              </p>
              <p>
                Completed an intensive six-month Full Stack Web Development
                Bootcamp at Binar Academy.
              </p>
              <a
                href="https://drive.google.com/file/d/1NIy-8EXHfERxhHtXzoCVEd9jY1wiMP7g/view?usp=sharing"
                className="btn btn-primary"
              >
                View Certificate
              </a>
            </div>

            <div className="project-item">
              <h3>Beginner Machine Learning Engineer - Dicoding</h3>
              <p className="tech-stack">
                <span className="badge">Python</span>
                <span className="badge">Pandas</span>
                <span className="badge">NumPy</span>
                <span className="badge">Seaborn</span>
                <span className="badge">Matplotlib</span>
              </p>
              <p>
                Completed a four-month intensive scholarship program at
                Dicoding, focusing on practical Prompt Engineering and Beginner
                Machine Learning Engineer skills through project-based learning.
              </p>
              <a
                href="https://drive.google.com/file/d/17dAeGpSS-r6Kp2RCz0xDi3-FMWT99NCY/view?usp=sharing"
                className="btn btn-primary"
              >
                View Certificate
              </a>
            </div>

            <div className="project-item">
              <h3>Prompt Engineering - Dicoding</h3>
              <p className="tech-stack">
                <span className="badge">Role Prompting</span>
                <span className="badge">Chain of Thought</span>
                <span className="badge">Self-Consistency</span>
              </p>
              <p>
                Completed a four-month intensive scholarship program at
                Dicoding, focusing on practical Prompt Engineering and Beginner
                Machine Learning Engineer skills through project-based learning.
              </p>
              <a
                href="https://drive.google.com/file/d/1UUcpg3tb7WzGFc8qwL6CK_g5Y4FnKmjq/view?usp=sharing"
                className="btn btn-primary"
              >
                View Certificate
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <p>© 2026 Dio Hidian Sonjaya. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
