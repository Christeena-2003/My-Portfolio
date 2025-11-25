import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="w-full d-flex justify-content-between align-items-center  p-3 bg-dark text-white" >
      <h1 className="m-0">Christeena J</h1>

      <nav className="d-flex gap-4">
        <Link to="/" className="text-white text-decoration-none">
          <h5 className="m-0">Home</h5>
        </Link>

        <Link to="/about" className="text-white text-decoration-none">
          <h5 className="m-0">About me</h5>
        </Link>

        <Link to="/portfolio" className="text-white text-decoration-none">
          <h5 className="m-0">Portfolio</h5>
        </Link>

        <Link to="/contact" className="text-white text-decoration-none">
          <h5 className="m-0">Contact</h5>
        </Link>
      </nav>
    </header>
  );
}

export default Header;
