import { Link } from "react-router-dom";
import React from "react";
import { MapPin, CreditCard, Users, Star, Globe } from "lucide-react";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <div className="hero-container">
      {/* Glowing Blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-40 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-100 rounded-full blur-3xl opacity-30 -z-10"></div>

      {/* MapPin icon */}
      <div className="mb-6 flex justify-center">
        <div className="bg-[#ffeae8] p-3 rounded-full shadow-md">
          <MapPin size={32} className="text-[#f56551]" />
        </div>
      </div>

      {/* Headings */}
     <h1 className="hero-heading">
  <span className="block text-gray-900 font-extrabold leading-tight text-4xl sm:text-5xl md:text-6xl">
    Discover Your Next Adventure<br />
  with AI-Powered Trip Planning
 </span>
  
</h1>

      {/* Subheading */}
      <p className="hero-subheading">
        Personalized travel itineraries created by AI in seconds.
        <br className="hidden md:block" />
        Your perfect trip is just a few clicks away.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
        <Link to="/create-trip">
          <Button className="hero-button plan-button">
            Plan Your Trip
          </Button>
        </Link>
        <Link to="/how-it-works">
          <Button className="hero-button how-button">
            How It Works
          </Button>
        </Link>
      </div>

      {/* Testimonial */}
      <div className="testimonial-box mt-16">
        <div className="testimonial-stars">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" />
          ))}
        </div>
        <p className="testimonial-text">
          "TravelAI created the perfect Paris itinerary for our honeymoon. We discovered amazing restaurants and
          attractions we would have never found on our own!"
        </p>
        <div>
          <p className="font-bold">Sarah Johnson</p>
          <p className="text-sm text-gray-500">Paris Trip</p>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="feature-section mt-28 flex flex-wrap justify-center gap-4 md:gap-8">
        {[
          { icon: <Globe className="h-6 w-6 text-[#f56551]" />, title: "Minutes, Not Hours", subtitle: "Plan in" },
          { icon: <Users className="h-6 w-6 text-[#f56551]" />, title: "Personalized Plans", subtitle: "100%" },
          { icon: <CreditCard className="h-6 w-6 text-[#f56551]" />, title: "Free to Use", subtitle: "Completely" },
        ].map((item, i) => (
          <div key={i} className="travel-feature-card">
            <div className="travel-feature-icon">{item.icon}</div>
            <div className="text-left">
              <p className="text-sm text-gray-500">{item.subtitle}</p>
              <p className="font-bold text-sm sm:text-base">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
