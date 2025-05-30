import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="landing-header">
      <div className="header-inner">
        {/* 🔻 Logo Left */}
        <Link to="/" className="header-logo">
          <div className="logo-icon-wrapper">
            <MapPin className="logo-icon" />
          </div>
          <span className="logo-text">TravelAI</span>
        </Link>

        {/* 🔺 Buttons Right */}
        <div className="header-buttons">
          <Link to="/login">
            <button className="button-login">Log In</button>
          </Link>
          <Link to="/create-trip">
            <button className="button-trip">Plan Your Trip</button>
          </Link>
        </div>
      </div>
    </header>
  );
}
