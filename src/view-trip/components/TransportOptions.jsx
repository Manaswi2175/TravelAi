import React from "react";

function TransportOptions({ transport }) {
  if (!transport || transport.length === 0)
    return <p className="no-transport">No transport options available.</p>;

  return (
    <div className="transport-section">
      <h2 className="transport-title">🚆 Transport Options</h2>
      <div className="transport-grid">
        {transport.map((option, index) => (
          <div key={index} className="transport-card">
            <h3 className="transport-type">
              {option.type} <span>🛣️</span>
            </h3>
            <p className="transport-details">
              {option.distance} – {option.travelTime}
            </p>
            <p className="transport-cost">💰 {option.cost}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TransportOptions;
