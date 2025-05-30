import React from "react";

function FoodRecommendations({ food }) {
  if (!food) return <p className="no-food">No food recommendations available.</p>;

  return (
    <div className="food-wrapper">
      <div className="food-section">
        <h2 className="food-title">🍽️ Food Recommendations</h2>

        <h3 className="sub-heading">Local Specialties:</h3>
        <ul className="food-list">
          {food.localSpecialties.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <h3 className="sub-heading">Top Restaurants:</h3>
        <ul className="food-paragraph">
          {food.topRestaurants.map((restaurant, index) => (
            <li key={index}>
              <strong>{restaurant.name}</strong> – {restaurant.specialty}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default FoodRecommendations;
