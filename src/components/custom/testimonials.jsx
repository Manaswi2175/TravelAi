import { Star } from "lucide-react";
import React from "react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      trip: "Paris Trip",
      rating: 5,
      text: "TravelAI created the perfect Paris itinerary for our honeymoon. We discovered amazing restaurants and attractions we would have never found on our own!",
    },
    {
      name: "Michael Chen",
      trip: "Tokyo Adventure",
      rating: 5,
      text: "The AI recommended local spots that weren't in any guidebook. My Tokyo trip was authentic and unforgettable thanks to TravelAI.",
    },
    {
      name: "Emma Rodriguez",
      trip: "Italy Tour",
      rating: 5,
      text: "Planning a multi-city Italy trip was overwhelming until I found TravelAI. The day-by-day itinerary saved us so much time and stress!",
    },
  ];

  return (
    <section id="testimonials" className="testimonials-section">
      <h2 className="testimonials-heading">What Our Travelers Say</h2>
      <p className="testimonials-subheading">
        Join thousands of happy travelers who planned their perfect trips with TravelAI
      </p>
      <div className="testimonial-grid">
        {testimonials.map((testimonial, index) => (
          <div className="testimonial-card" key={index}>
            <img
              src={`https://i.pravatar.cc/150?img=${index + 30}`}
              alt={testimonial.name}
              className="testimonial-avatar"
            />
            <div className="testimonial-stars">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="star-icon" fill="currentColor" />
              ))}
            </div>
            <p className="testimonial-text">"{testimonial.text}"</p>
            <p className="testimonial-name">{testimonial.name}</p>
            <p className="testimonial-trip">{testimonial.trip}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
