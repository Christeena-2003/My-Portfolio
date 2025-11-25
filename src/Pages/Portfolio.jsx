import React from "react";
import { Link } from "react-router-dom";
import {
  FaLaptopCode,
  FaTools,
  FaCertificate,
  FaGraduationCap,
  FaBriefcase,
  FaGithub,
} from "react-icons/fa";
import "../App.css";

function Portfolio() {
  const projects = [
    {
  title: "Samsung Store Clone",
  description:
    "A design-focused replica of Samsung’s online store, showcasing a modern and responsive e-commerce layout with product listings and category browsing. No backend functionality implemented.",
  tech: "HTML, CSS, Bootstrap",
  github: "https://christeena-2003.github.io/Samsung-store/",
},
{
  title: "Orebella Jewellery Website",
  description:
    "A design-oriented premium jewellery website highlighting elegant styling, product showcase sections, and a visually appealing responsive layout. Purely front-end design without dynamic functionality.",
  tech: "HTML, CSS, Tailwind CSS",
  github: "https://christeena-2003.github.io/Oreballa-jewels/",
},
{
  title: "Travel Blog Website",
  description:
    "A visually engaging travel blog layout created as a front-end design project, featuring destination highlights, image storytelling, and smooth page navigation. No backend integration included.",
  tech: "HTML, CSS",
  github: "https://christeena-2003.github.io/travel-blog/",
},

    {
      title: "Resume Builder Website",
      description:
        "A responsive resume builder built with React, allowing users to input details, preview changes, and generate professional resumes.",
      tech: "React, JavaScript, Material UI",
      
    },
    {
      title: "IoT Smart Door Lock System",
      description:
        "Automated smart door locking system using ESP32 with remote access through the Blynk mobile application.",
      tech: "ESP32, Sensors, Blynk, Arduino IDE",
    },
  ];

  return (
    <div
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1526403225707-795472b6358f?auto=format&fit=crop&w=1920&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.65)",
          minHeight: "100vh",
          padding: "70px 0",
        }}
      >
        <div className="container text-white">
          <h2 className="fw-bold text-center mb-5">My Portfolio</h2>

          {/* ✅ EXPERIENCE */}
          <h3 className="mb-4 d-flex align-items-center gap-2">
            <FaBriefcase size={26} /> Experience
          </h3>

          <div className="experience-box fs-5 mb-5">
            <p className="fw-semibold mb-1">
              MEARN Stack Intern — Luminar Technolab
            </p>
            <p className="text-info mb-2">July 2025 – Jan 2026</p>
            <ul>
              <li>Developed full-stack web applications using MERN stack</li>
              <li>Created reusable UI components and responsive layouts</li>
              <li>Integrated APIs and database interactions</li>
              <li>Version control using Git & GitHub</li>
            </ul>
          </div>

          {/* ✅ PROJECTS */}
          <h3 className="mb-4 d-flex align-items-center gap-2">
            <FaLaptopCode size={28} /> Projects
          </h3>

          <div className="row mb-5">
            {projects.map((proj, index) => (
              <div className="col-md-6 mb-4" key={index}>
                <div className="card project-card h-100">
                  <div className="card-body">
                    <h5 className="fw-bold">{proj.title}</h5>
                    <p>{proj.description}</p>
                    <p className="text-primary fw-semibold">{proj.tech}</p>

                    {/* ✅ GitHub Button */}
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline-light mt-2 d-flex align-items-center gap-2"
                      >
                        <FaGithub /> View on GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ✅ SKILLS */}
          <h3 className="mb-3 d-flex align-items-center gap-2">
            <FaTools size={26} /> Skills
          </h3>
          <ul className="fs-5 mb-5">
            <li>React.js</li>
            <li>JavaScript</li>
            <li>HTML & CSS</li>
            <li>SQL</li>
            <li>C Programming</li>
          </ul>

          

          {/* ✅ EDUCATION */}
          <h3 className="mb-3 d-flex align-items-center gap-2">
            <FaGraduationCap size={26} /> Education
          </h3>
          <div className="fs-5 mb-5">
            <p className="fw-semibold mb-1">
              B.Tech in Computer Science — Rajadhani Institute of Engineering and Technology
            </p>
            <p>Nov 2021 – Apr 2025 | CGPA: 7.32</p>
          </div>

          {/* ✅ CONTACT BUTTON */}
          <div className="text-center mt-4">
            <Link to="/contact" className="btn btn-primary px-4 py-2 me-3">
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
