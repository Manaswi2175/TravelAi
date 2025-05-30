import React from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import { MapPin } from "lucide-react";


function TripHeader() {
  return (
    <header className="trip-header-container">
      <div className="header-inner">
        <Link to="/" className="logo-container">
          <MapPin size={28} className="logo-icon" />
          <span className="logo-text">TravelAI</span>
        </Link>

        <nav className="nav-links">
          <Link to="/" className="nav-button">Home</Link>
        </nav>
      </div>
    </header>
  );
}

export default TripHeader;
