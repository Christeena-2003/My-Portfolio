import React from "react";
import resumeFile from "../assets/Christeena-resume.pdf";
import "../App.css";

function About() {
  return (
    <div
      style={{
        backgroundImage: `url(https://t4.ftcdn.net/jpg/04/02/41/49/360_F_402414917_IMNLGpjYhMJ4WGT3s93zMNd3FpCefmmn.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "80px 0",
      }}
    >
      <div
        style={{
          width: "100%",
          backgroundColor: "rgba(0,0,0,0.7)",
          padding: "60px 0",
        }}
      >
        <div className="container text-white">
          <h2 className="text-center fw-bold mb-5" style={{ fontSize: "2.8rem" }}>
            About Me
          </h2>

          <div className="row align-items-center text-justify">
            {/* LEFT COLUMN - Text */}
            <div className="col-md-6 mb-4">
              <p className="fs-5 mb-3">
                Hi, I’m <strong>Christeena J</strong>, a passionate web developer from
                Kollam. I specialize in <strong>website designing</strong>, <strong>front-end development</strong>,
                and creating responsive, user-friendly web applications that look
                modern and professional.
              </p>

              <p className="fs-5 mb-3">
                I enjoy building interactive user interfaces, designing clean layouts,
                and ensuring every project delivers a seamless experience across all
                devices. My focus is on combining <strong>creativity</strong> with <strong>functionality</strong> to bring ideas to life digitally.
              </p>

              <p className="fs-5 mb-4">
                I’m always learning and exploring new tools and trends in web
                development, aiming to create solutions that not only work perfectly
                but also leave a lasting impression.
              </p>

              <a
                href={resumeFile}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary px-4 py-2"
                style={{ fontSize: "1.1rem", fontWeight: "500" }}
              >
                View Resume
              </a>
            </div>

            {/* RIGHT COLUMN - Skills */}
            <div className="col-md-6">
              <div className="p-4" style={{ backgroundColor: "rgba(255,255,255,0.1)", borderRadius: "12px" }}>
                <h5 className="mb-4 fw-bold">My Skills</h5>
                <ul style={{ listStyle: "none", paddingLeft: 0, fontSize: "1.1rem" }}>
                  <li>💻 Website Designing</li>
                  <li>🖌 Front-End Development (React, HTML, CSS, JavaScript)</li>
                  <li>⚡ Responsive & Mobile-Friendly Layouts</li>
                  <li>🛠 Continuous Learning & Problem Solving</li>
                  <li>🌐 Building Interactive & Dynamic Web Applications</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
