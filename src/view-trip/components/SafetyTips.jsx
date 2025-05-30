import React from "react";

function SafetyTips({ safety }) {
  if (!safety) return <p className="no-safety">⚠️ No safety information available.</p>;

  return (
    <div className="safety-container">
      <h2 className="safety-heading">🛡️ Safety & Emergency Information</h2>

      <div className="safety-card">
        <h3 className="safety-section-title">📞 Emergency Numbers</h3>
        <div className="safety-info-grid">
          <p><strong>🚔 Police:</strong> {safety.emergencyNumbers.police}</p>
          <p><strong>🚑 Ambulance:</strong> {safety.emergencyNumbers.ambulance}</p>
          <p><strong>📱 Tourist Helpline:</strong> {safety.emergencyNumbers.touristHelpline}</p>
        </div>
      </div>

      <div className="safety-card tips-card">
        <h3 className="safety-section-title">🧳 Travel Tips</h3>
        <ul className="safety-tips-list">
          {safety.travelTips.map((tip, index) => (
            <li key={index}><span>✅</span> {tip}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default SafetyTips;
