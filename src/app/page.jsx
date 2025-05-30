// File: D:\manaswi\wanderly\src\app\page.jsx (or wherever your route file is)

import React from "react";
import Header from "../components/custom/header";
import Hero from "../components/custom/Hero";
import Features from "../components/custom/features";
import HowItWorks from "../components/custom/how-it-works";
import Testimonials from "../components/custom/testimonials";
import CallToAction from "../components/custom/call-to-action";
import Footer from "../components/custom/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Header component with navigation */}
      <Header />

      {/* Hero section with main call-to-action */}
      <Hero />

      {/* Features section highlighting key benefits */}
      <Features />

      {/* How it works section explaining the process */}
      <HowItWorks />

      {/* Testimonials from happy customers */}
      <Testimonials />

      {/* Call to action section to encourage sign-ups */}
      <CallToAction />

      {/* Footer with links and additional information */}
      <Footer />
    </main>
  );
}
