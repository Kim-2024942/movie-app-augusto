import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  const linkStyle = (path) => ({
    margin: "0 10px",
    textDecoration: "none",
    color: location.pathname === path ? "#ff6347" : "#fff",
    fontWeight: location.pathname === path ? "bold" : "normal",
  });

  return (
    <header className="header">
      <div className="logo-container">
        <img src="/logo.png" alt="Logo" className="logo" />
        <h1 className="app-title">MovieApp</h1>
      </div>

      <nav>
        <Link to="/" style={linkStyle("/")}>
          Home
        </Link>
        <Link to="/my-list" style={linkStyle("/my-list")}>
          My List
        </Link>
      </nav>
    </header>
  );
}
