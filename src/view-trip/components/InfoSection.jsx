import React from "react";

function InfoSection({ trip }) {
  return (
    <div className="info-container">
      <h2 className="info-title">
        {trip?.userSelection?.homeCity?.label || "Starting Location"}
        <span className="arrow"> ➝ </span>
        {trip?.userSelection?.location?.label || "Destination"}
      </h2>

      <div className="info-details">
        <span className="info-item">🗓 {trip?.userSelection?.days || "N/A"} Days</span>
        <span className="info-item">💰 {trip?.userSelection?.budget || "N/A"} Budget</span>
        <span className="info-item">👥 {trip?.userSelection?.travelers || "N/A"} Travelers</span>
      </div>
    </div>
  );
}

export default InfoSection;
