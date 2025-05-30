import React from 'react';


function Accommodation({ accommodations }) {
  if (!accommodations || accommodations.length === 0) {
    return <p className="no-data">No accommodation details available.</p>;
  }

  return (
    <div className="accommodation-section">
      <h2 className="accommodation-title">🏨 Accommodation</h2>
      <div className="accommodation-grid">
        {accommodations.map((hotel, index) => (
          <div key={index} className="hotel-card">
            <h3 className="hotel-name">{hotel.name}</h3>
            <p className="hotel-address">{hotel.address}</p>
            <p className="hotel-info">⭐ {hotel.rating} - 💰 {hotel.priceRange}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Accommodation;
