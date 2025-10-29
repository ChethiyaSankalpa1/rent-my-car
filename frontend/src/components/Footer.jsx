import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin, FiChevronRight } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Column 1 - About */}
          <div>
            <h3 className="text-2xl font-bold text-yellow-400 mb-4">RentMyCar</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Experience the authentic way to travel in Sri Lanka. Rent a car and explore at your own pace with or without a driver.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 hover:bg-blue-600 text-white p-2.5 rounded-full transition-all duration-300 transform hover:scale-110">
                <FiFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-blue-400 text-white p-2.5 rounded-full transition-all duration-300 transform hover:scale-110">
                <FiTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-pink-600 text-white p-2.5 rounded-full transition-all duration-300 transform hover:scale-110">
                <FiInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-blue-700 text-white p-2.5 rounded-full transition-all duration-300 transform hover:scale-110">
                <FiLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-5">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="flex items-center text-gray-400 hover:text-yellow-400 transition-colors duration-200 group">
                  <FiChevronRight className="mr-2 text-yellow-400 group-hover:translate-x-1 transition-transform duration-200" size={16} />
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center text-gray-400 hover:text-yellow-400 transition-colors duration-200 group">
                  <FiChevronRight className="mr-2 text-yellow-400 group-hover:translate-x-1 transition-transform duration-200" size={16} />
                  Our Vehicles
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center text-gray-400 hover:text-yellow-400 transition-colors duration-200 group">
                  <FiChevronRight className="mr-2 text-yellow-400 group-hover:translate-x-1 transition-transform duration-200" size={16} />
                  Booking Guide
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center text-gray-400 hover:text-yellow-400 transition-colors duration-200 group">
                  <FiChevronRight className="mr-2 text-yellow-400 group-hover:translate-x-1 transition-transform duration-200" size={16} />
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FiMail className="mr-3 text-yellow-400 mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <a href="mailto:info@tuktukrentals.com" className="text-gray-300 hover:text-yellow-400 transition-colors">
                    info@rentmycar.com
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <FiPhone className="mr-3 text-yellow-400 mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <a href="tel:+94112345678" className="text-gray-300 hover:text-yellow-400 transition-colors">
                    +94 11 234 5678
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <FiMapPin className="mr-3 text-yellow-400 mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="text-gray-300">Colombo, Sri Lanka</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4 - Newsletter */}
          <div>
            <h4 className="text-lg font-bold text-white mb-5">Newsletter</h4>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">
              Subscribe to get special offers, free giveaways, and updates.
            </p>
            <div className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-300 placeholder-gray-500 transition-all duration-200"
              />
              <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-6 py-3 rounded-lg font-bold transition-all duration-200 transform hover:scale-105 shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} <span className="text-yellow-400 font-semibold">RentMyCar</span>. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="#" className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">Terms of Service</a>
              <a href="#" className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">Cookie Policy</a>
              <a href="#" className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
