import { Link } from "react-router-dom";
import React from "react";
import Button from "../ui/Button";
import { MapPin } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="call-to-action-container">
      {/* Decorative blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      <div className="blob blob-3"></div>
      <div className="circle-pattern"></div>

      <div className="container mx-auto px-4 text-center">
        <div className="icon-heading-wrapper">
          <div className="icon-circle">
            <MapPin size={32} className="text-[#f56551]" />
          </div>
          <h2 className="heading text-black">Ready to Plan Your Dream Trip?</h2>
        </div>

        <p className="text-xl text-gray-700 max-w-2xl mx-auto mb-10">
          Create your personalized travel itinerary in minutes with our AI-powered trip planner. No more endless
          research or stressful planning.
        </p>
<div className="cta-button-group">
  <Link to="/create-trip">
    <Button className="cta-button bg-[#f56551] hover:bg-[#e04f3d] text-white text-lg px-12 py-6 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1">
      Start Planning Now
    </Button>
  </Link>
  <Link to="/examples">
    <Button variant="outline" className="cta-button text-lg px-12 py-6 hover:shadow-md transition-all border-2">
      See Example Itineraries
    </Button>
  </Link>
</div>
        <div className="mt-12 text-gray-600">
          <p>No credit card required • Free to use • Cancel anytime</p>
        </div>
      </div>
    </section>
  );
}
