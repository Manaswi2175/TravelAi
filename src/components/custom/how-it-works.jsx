// HowItWorks.jsx
import React from "react";
import { Check } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Tell us about your trip",
    description: "Enter your destination, travel dates, and preferences to get started.",
    points: [
      "Specify your destination and travel dates",
      "Add number of travelers and trip duration",
      "Tell us about your travel goals",
    ],
  },
  {
    number: "02",
    title: "Customize your preferences",
    description: "Select your budget, travel style, and interests to personalize your experience.",
    points: [
      "Select your budget range",
      "Choose your preferred activities",
      "Indicate dietary restrictions or preferences",
    ],
  },
  {
    number: "03",
    title: "Get your AI-generated itinerary",
    description: "Our AI creates a detailed day-by-day plan tailored to your preferences.",
    points: [
      "Review AI-generated attractions and activities",
      "See restaurant recommendations based on your taste",
      "Get optimized daily schedules with maps",
    ],
  },
  {
    number: "04",
    title: "Refine and enjoy your trip",
    description: "Make adjustments if needed, then download your itinerary and enjoy your journey!",
    points: [
      "Make adjustments to your itinerary if needed",
      "Download your complete travel plan",
      "Access your itinerary offline during your trip",
    ],
  },
];

export default function HowItWorks() {
  return (
    <section className="how-it-works-section">
       <div className="text-center mb-16"></div>
      <h2 className="section-heading">How TravelAI Works</h2>
      <p className="section-subtitle">Creating your perfect trip is simple with our 4-step process</p>

      <div className="steps-wrapper">
        {steps.map((step, index) => (
          <div className={`step-card ${index % 2 === 0 ? "left" : "right"}`} key={index}>
            <div className="step-number">{step.number}</div>
            <div className="step-content">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <ul>
                {step.points.map((point, i) => (
                  <li key={i}>
                    <Check className="check-icon" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
