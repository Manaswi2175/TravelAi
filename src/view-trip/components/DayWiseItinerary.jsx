import React from "react";


function DayWiseItinerary({ itinerary }) {
  if (!itinerary) return <p className="no-itinerary">No itinerary available.</p>;

  return (
      <div className="itinerary-section">
        <h2 className="itinerary-title">📅 Day-wise Itinerary</h2>
        {Object.entries(itinerary).map(([day, activities]) => (
          <div key={day} className="itinerary-day">
            <h3 className="day-title">{day}</h3>
            <p className="activity morning"><strong>Morning:</strong> {activities.morning}</p>
            <p className="activity afternoon"><strong>Afternoon:</strong> {activities.afternoon}</p>
            <p className="activity evening"><strong>Evening:</strong> {activities.evening}</p>
          </div>
        ))}
     
    </div>
  );
}

export default DayWiseItinerary;
