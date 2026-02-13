import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* About / Logo */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">My Shop</h2>
          <p className="text-gray-400">
            Your one-stop shop for quality products online. Fast delivery and secure checkout.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-white transition-colors">Home</a>
            </li>
            <li>
              <a href="/" className="hover:text-white transition-colors">Products</a>
            </li>
            <li>
              <a href="/" className="hover:text-white transition-colors">About Us</a>
            </li>
            <li>
              <a href="/" className="hover:text-white transition-colors">Contact</a>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Categories</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white transition-colors">Men's Clothing</a></li>
            <li><a href="/" className="hover:text-white transition-colors">Women's Clothing</a></li>
            <li><a href="/" className="hover:text-white transition-colors">Electronics</a></li>
            <li><a href="/" className="hover:text-white transition-colors">Jewelery</a></li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact Us</h3>
          <p className="text-gray-400 mb-4">123 Main Street, City, Country</p>
          <p className="text-gray-400 mb-2">Email: support@myshop.com</p>
          <p className="text-gray-400 mb-4">Phone: +123 456 7890</p>

          <div className="flex gap-4 mt-2">
            <a href="#" className="hover:text-white transition-colors"><FaFacebookF /></a>
            <a href="#" className="hover:text-white transition-colors"><FaTwitter /></a>
            <a href="#" className="hover:text-white transition-colors"><FaInstagram /></a>
            <a href="#" className="hover:text-white transition-colors"><FaLinkedinIn /></a>
          </div>
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} My Shop. All rights reserved.
      </div>
    </footer>
  );
};


