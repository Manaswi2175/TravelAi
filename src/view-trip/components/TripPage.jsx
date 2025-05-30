import React from "react";


function TripPage({ trip }) {
  return (
    <div className="trip-page-body">
      <div className="trip-content-container">
        {/* Your components here */}
        <InfoSection trip={trip} />
        {/* other components */}
      </div>

      <footer className="trip-footer">© 2025 Your Travel Site</footer>
    </div>
  );
}

export default TripPage;
