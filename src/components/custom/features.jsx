import {
  Calendar,
  CreditCard,
  Users,
  Compass,
  Clock,
  Sparkles,
} from "lucide-react";
import React from "react";

export default function Features() {
  const features = [
    {
      icon: <Sparkles className="w-7 h-7" />,
      title: "AI-Powered Recommendations",
      description:
        "Our AI analyzes thousands of data points to design your dream travel plan — effortlessly.",
    },
    {
      icon: <Clock className="w-7 h-7" />,
      title: "Save Time Planning",
      description:
        "Create your trip in minutes — not hours. AI does the research, you enjoy the ride.",
    },
    {
      icon: <Compass className="w-7 h-7" />,
      title: "Discover Hidden Gems",
      description:
        "Go beyond the tourist spots. Find hidden cafes, scenic views, and secret hangouts.",
    },
    {
      icon: <Users className="w-7 h-7" />,
      title: "Group-Friendly Planning",
      description:
        "Traveling with friends or family? We customize it for everyone’s tastes.",
    },
    {
      icon: <CreditCard className="w-7 h-7" />,
      title: "Budget Optimization",
      description:
        "Tell us your budget, and we’ll optimize your entire experience without breaking the bank.",
    },
    {
      icon: <Calendar className="w-7 h-7" />,
      title: "Flexible Scheduling",
      description:
        "Plans change? Your itinerary adapts — real-time updates for real-life travel.",
    },
  ];

  return (
    <section className="features-section py-20 px-4 bg-[#fdfcfc]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="features-heading text-4xl md:text-5xl features-heading mb-4">
            Why Choose TravelAI?
          </h2>
          <p className="features-subtitle text-lg text-gray-600 max-w-xl mx-auto">
            Let intelligent planning turn your next trip into your best memory.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div key={index} className="feature-card square-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
