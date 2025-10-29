import React, { useState } from 'react';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);

  return (
    <>
      {/* Professional Top Banner */}
      <div className="bg-yellow-400 text-gray-900 py-2 md:py-2.5 text-center font-medium text-xs md:text-sm z-50 relative">
        <div className="flex flex-col md:flex-row items-center justify-center space-y-1.5 md:space-y-0 md:space-x-4 px-4">
          <span className="font-bold">⚡ High demand! Book your car now ⚡</span>
          <button className="bg-gray-900 hover:bg-black text-yellow-400 px-4 md:px-5 py-1 md:py-1.5 rounded-md font-semibold text-xs transition-all duration-200">
            CHAT WITH US!
          </button>
        </div>
      </div>

      {/* Main Header/Navigation */}
      <header className="bg-black text-white shadow-lg z-50 relative">
        <div className="w-full px-4 md:px-6">
          <div className="flex justify-between items-center py-3 md:py-4">
            <div className="flex items-center">
              <Link to="/" className="text-lg md:text-2xl font-bold tracking-tight">
                RentMy<span className="text-yellow-400">Car</span>.com
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6">
              <Link to="/" className="text-yellow-400 hover:text-yellow-300 font-bold text-sm transition-colors duration-200 uppercase">
                BOOK NOW
              </Link>
              
              {/* HOW IT WORKS Dropdown */}
              <div 
                className="relative group" 
                onMouseEnter={() => setHowItWorksOpen(true)} 
                onMouseLeave={() => setHowItWorksOpen(false)}
              >
                <button className="text-white hover:text-yellow-400 font-medium text-sm transition-colors duration-200 uppercase flex items-center">
                  HOW IT WORKS
                  <FiChevronDown className="ml-1" size={14} />
                </button>
                
                {howItWorksOpen && (
                  <div className="absolute top-full left-0 mt-0 w-56 bg-black border border-gray-800 shadow-2xl rounded-lg overflow-hidden z-50 pt-2">
                    <Link 
                      to="/car-itineraries" 
                      className="block px-6 py-3 text-white hover:bg-gray-900 transition-colors"
                      onClick={() => setHowItWorksOpen(false)}
                    >
                      Car Itineraries
                    </Link>
                    <Link 
                      to="/faq" 
                      className="block px-6 py-3 text-white hover:bg-gray-900 transition-colors"
                      onClick={() => setHowItWorksOpen(false)}
                    >
                      FAQ
                    </Link>
                    <Link 
                      to="/pricing" 
                      className="block px-6 py-3 text-white hover:bg-gray-900 transition-colors"
                      onClick={() => setHowItWorksOpen(false)}
                    >
                      Pricing
                    </Link>
                  </div>
                )}
              </div>
              
              <Link to="/gallery" className="text-white hover:text-yellow-400 font-medium text-sm transition-colors duration-200 uppercase">
                GALLERY
              </Link>
              <Link to="/blog" className="text-white hover:text-yellow-400 font-medium text-sm transition-colors duration-200 uppercase">
                BLOG
              </Link>
              <Link to="/about" className="text-white hover:text-yellow-400 font-medium text-sm transition-colors duration-200 uppercase">
                ABOUT
              </Link>
              <Link to="/tournament" className="text-white hover:text-yellow-400 font-medium text-sm transition-colors duration-200 uppercase">
                CAR RALLY
              </Link>
              <Link to="/jobs" className="text-white hover:text-yellow-400 font-medium text-sm transition-colors duration-200 uppercase">
                JOBS
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white focus:outline-none p-2 rounded-lg hover:bg-gray-900 transition-colors"
              >
                {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-black border-t border-gray-800 py-4 animate-fadeIn">
              <nav className="flex flex-col space-y-1">
                <Link 
                  to="/" 
                  className="text-yellow-400 hover:text-yellow-300 font-bold px-4 py-3 transition-colors uppercase text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  BOOK NOW
                </Link>
                <Link 
                  to="/car-itineraries" 
                  className="text-white hover:text-yellow-400 font-medium px-4 py-3 transition-colors uppercase text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  CAR ITINERARIES
                </Link>
                <Link 
                  to="/faq" 
                  className="text-white hover:text-yellow-400 font-medium px-4 py-3 transition-colors uppercase text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  FAQ
                </Link>
                <Link 
                  to="/pricing" 
                  className="text-white hover:text-yellow-400 font-medium px-4 py-3 transition-colors uppercase text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  PRICING
                </Link>
                <Link 
                  to="/gallery" 
                  className="text-white hover:text-yellow-400 font-medium px-4 py-3 transition-colors uppercase text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  GALLERY
                </Link>
                <Link 
                  to="/about" 
                  className="text-white hover:text-yellow-400 font-medium px-4 py-3 transition-colors uppercase text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  ABOUT
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
