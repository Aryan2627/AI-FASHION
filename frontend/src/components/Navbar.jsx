import React from "react";

function Navbar({ scrolled }) {
  return (
    <header className={`navbar ${scrolled ? "navbar-scroll" : ""}`}>
      
      <div className="logo">
        Stitch<span>AI</span>
      </div>

      <nav>
        <a href="#">Product</a>
        <a href="#">Features</a>
        <a href="#">Pricing</a>
      </nav>

      <div className="nav-actions">
        <button className="ghost-btn">Login</button>
        <button className="primary-btn">Start Free</button>
      </div>

    </header>
  );
}

export default Navbar;