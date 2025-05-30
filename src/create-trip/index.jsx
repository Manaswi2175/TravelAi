// ✅ CreateTrip.jsx with enhanced input boxes

import React, { useState } from "react";
import GooglePlacesAutocomplete from "react-google-places-autocomplete";
import TripHeader from "./TripHeader";
import Button from "../components/ui/Button";
import { SelectBudgetOptions, SelectTravelersList, AI_PROMPT } from "../constants/options";
import { toast } from "sonner";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../service/firebaseConfig";
import { chatSession } from "../service/AIModel";
import { useNavigate } from "react-router-dom";


function CreateTrip() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ homeCity: null, location: null, budget: null, travelers: null, days: "" });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (name, value) => {
    if (name === "days" && (isNaN(value) || value <= 0)) {
      toast.error("Please enter a valid number of days.");
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerateTrip = () => {
    if (!formData.homeCity || !formData.location || !formData.days || !formData.budget || !formData.travelers) {
      toast.error("Please fill out all fields.");
      return;
    }
    toast.success("🚀 Generating Trip!");
    generateTripAI();
  };

  const generateTripAI = async () => {
    try {
      setLoading(true);
      const FINAL_PROMPT = AI_PROMPT
        .replace("{homecity}", formData?.homeCity?.label || "Unknown")
        .replace("{location}", formData?.location?.label || "Unknown")
        .replace("{totalDays}", formData?.days.toString() || "Unknown")
        .replace("{budget}", formData?.budget || "Unknown")
        .replace("{traveler}", formData?.travelers || "Unknown");

      const aiResponse = await chatSession.sendMessage(FINAL_PROMPT);
      const aiResponseText = await aiResponse?.response?.text();

      if (!aiResponseText || aiResponseText.length < 10) throw new Error("AI returned an empty response.");
      let tripData;
      try {
        tripData = JSON.parse(aiResponseText);
      } catch (e) {
        toast.error("Invalid AI response. Please try again.");
        return;
      }

      toast.success("🎉 Trip Generated Successfully!");
      await saveTripToDB(tripData);
    } catch (e) {
      toast.error("Error generating trip. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const saveTripToDB = async (tripData) => {
    const docId = Date.now().toString();
    await setDoc(doc(db, "AITrips", docId), { userSelection: formData, tripData });
    navigate(`/view-trip/${docId}`);
  };

  return (
    <div className="create-trip-container">
      <TripHeader />
      <main className="trip-form-section">
        <div className="trip-form-box">
          <h2 className="trip-title">Plan Your Trip</h2>
          <p className="trip-subtitle">Enter your travel preferences and let AI do the rest!</p>

          {/* 🏙️ Starting City */}
          <div className="input-group">
            <label className="input-label">🏙️ Starting City</label>
            <div className="input-enhanced input-box">
              <GooglePlacesAutocomplete
                apiKey={import.meta.env.VITE_GOOGLE_PLACE_API_KEY}
                selectProps={{ value: formData.homeCity, onChange: (v) => handleInputChange("homeCity", v) }}
              />
            </div>
          </div>

          {/* 📍 Destination */}
          <div className="input-group">
            <label className="input-label">📍 Destination</label>
            <div className="input-enhanced input-box">
              <GooglePlacesAutocomplete
                apiKey={import.meta.env.VITE_GOOGLE_PLACE_API_KEY}
                selectProps={{ value: formData.location, onChange: (v) => handleInputChange("location", v) }}
              />
            </div>
          </div>

          {/* 📆 Trip Duration */}
         <div className="input-group">
  <label className="input-label">📆 Trip Duration (in days)</label>
  <div className="input-enhanced input-box">
    <input
      type="number"
      value={formData.days}
      onChange={(e) => handleInputChange("days", e.target.value)}
      className="input-enhanced-field"
      placeholder="e.g., 5"
    />
  </div>
</div>
          {/* 💰 Budget Selection */}
          <div className="input-container">
            <p className="input-label">💰 Select Budget</p>
            <div className="budget-options-container">
              {SelectBudgetOptions.map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => handleInputChange("budget", opt.title)}
                  className={`budget-option-box ${formData.budget === opt.title ? "selected" : ""}`}
                >
                  <span>{opt.icon}</span>
                  <span>{opt.title}</span>
                  <span>{opt.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 🧳 Traveler Selection */}
          <div className="input-container">
            <p className="input-label">🧳 Who are you traveling with?</p>
            <div className="travelers-options-container">
              {SelectTravelersList.map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => handleInputChange("travelers", opt.people)}
                  className={`traveler-option-box ${formData.travelers === opt.people ? "selected" : ""}`}
                >
                  <span>{opt.icon}</span>
                  <span>{opt.title}</span>
                  <span>{opt.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="generate-trip-button">
            <Button className="generate-trip-btn" onClick={handleGenerateTrip} disabled={loading}>
              {loading ? "Generating..." : "Generate Trip"}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default CreateTrip;
