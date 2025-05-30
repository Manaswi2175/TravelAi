import { Link } from "react-router-dom";
import React from "react";
import { MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer bg-black py-12 text-gray-400">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="footer-logo-container flex items-center space-x-3 mb-4">
              <div className="logo-icon bg-[#ffeae8] p-2 rounded-full">
                <MapPin className="h-6 w-6 text-[#f56551]" />
              </div>
              <Link to="/" className="logo-text font-bold text-xl text-white">
                TravelAI
              </Link>
            </div>

            <p className="text-gray-400 mb-6">
              AI-powered trip planning that creates personalized travel itineraries in minutes.
            </p>

            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="YouTube">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links mr-12">
            <h3 className="font-bold text-lg mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3 mt-4">
              <li>
                <Link to="/destinations" className="text-white hover:text-[#f56551] transition-colors">
                  • Destinations
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-white hover:text-[#f56551] transition-colors">
                  • How It Works
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-white hover:text-[#f56551] transition-colors">
                  • Pricing
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-white hover:text-[#f56551] transition-colors">
                  • Travel Blog
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-white hover:text-[#f56551] transition-colors">
                  • FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="footer-links">
            <h3 className="font-bold text-lg mb-6 text-white">Popular Destinations</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/destinations/paris" className="text-gray-400 hover:text-white transition-colors">
                  • Paris, France
                </Link>
              </li>
              <li>
                <Link to="/destinations/tokyo" className="text-gray-400 hover:text-white transition-colors">
                  • Tokyo, Japan
                </Link>
              </li>
              <li>
                <Link to="/destinations/new-york" className="text-gray-400 hover:text-white transition-colors">
                  • New York, USA
                </Link>
              </li>
              <li>
                <Link to="/destinations/rome" className="text-gray-400 hover:text-white transition-colors">
                  • Rome, Italy
                </Link>
              </li>
              <li>
                <Link to="/destinations/bali" className="text-gray-400 hover:text-white transition-colors">
                  • Bali, Indonesia
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="footer-links">
            <h3 className="font-bold text-lg mb-6 text-white">Contact & Support</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                  • Contact Us
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-gray-400 hover:text-white transition-colors">
                  • Help Center
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">
                  • Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">
                  • Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/affiliate" className="text-gray-400 hover:text-white transition-colors">
                  • Affiliate Program
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom text-center border-t border-gray-700 pt-6">
          <p className="text-gray-500 text-sm">© {currentYear} TravelAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
