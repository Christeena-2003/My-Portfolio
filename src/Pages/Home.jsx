import React from "react";
import { Link } from "react-router-dom";
import resumeFile from "../assets/Christeena-resume.pdf";
import "../App.css";
import codingGif from "../assets/computer gif.gif";

function Home() {
  return (
    <div
      style={{
        backgroundImage:
          "url(https://i.pinimg.com/originals/88/15/63/881563d6444b370fa4ceea0c3183bb4c.gif)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      }}
      className="d-flex align-items-center"
    >
      {/* overlay */}
      <div
        className="w-100"
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.55)",
          minHeight: "100vh",
          padding: "60px 0",
        }}
      >
        <div className="container text-white" style={{marginTop:"50px"}}>
          <div className="row align-items-center">
            
            {/* ✅ LEFT COLUMN */}
            <div className="col-md-6 mb-5 mb-md-0 text-center text-md-start">
              <h1 className="fw-bold mb-3 home-title">
                Hi, I'm <span className="highlight">Christeena J</span>
              </h1>

              <h3 className="mb-4 home-subtitle">
                MERN Stack Developer
              </h3>

              <p className="fs-5 mb-4">
                I build clean, responsive and user-friendly web applications using
                React, Node.js, Express and MongoDB — turning ideas into meaningful
                digital experiences.
              </p>

              <div>
                <Link to="/contact" className="btn btn-primary px-4 py-2 me-3">
                  Hire Me
                </Link>

                <a
                  href={resumeFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light px-4 py-2"
                >
                  View Resume
                </a>
              </div>
            </div>

            {/* ✅ RIGHT COLUMN GIF */}
            <div className="col-md-6 text-center">
              <img
                src={codingGif}
                alt="coding gif"
                className="img-fluid rounded home-gif"
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
