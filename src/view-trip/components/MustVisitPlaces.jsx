import React from "react";

function MustVisitPlaces({ places }) {
  if (!places || places.length === 0) {
    return <p className="no-places">❌ No places found.</p>;
  }

  return (
    <div className="must-visit-container">
      <h2 className="must-visit-title">🏛️ Must Visit Places</h2>
      <div className="must-visit-grid">
        {places.map((place, index) => (
          <div key={index} className="visit-card">
            <h3 className="place-name">📍 {place.name}</h3>
            <p className="place-time">🗓️ Best Time: <strong>{place.bestTime}</strong></p>
            <p className="place-description">{place.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MustVisitPlaces;
