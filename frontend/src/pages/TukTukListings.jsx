import React, { useState, useEffect } from 'react';
import { FiSearch, FiFilter, FiStar, FiMapPin, FiClock, FiCalendar, FiUser, FiUsers, FiZap, FiDroplet, FiArrowRight, FiX, FiPhone, FiMail, FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const TukTukListings = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredCars, setFilteredCars] = useState([]);

  // Sample Car data matching the reference image
  const cars = [
    {
      id: 1,
      name: 'Sedan',
      type: 'Petrol',
      seats: 3,
      location: 'Colombo, Sri Lanka',
      price: 2500,
      rating: 4.8,
      available: true,
      image: 'https://images.unsplash.com/photo-1600891964098-1c0f0a5d0a1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      features: ['AC', 'Charging Port', 'GPS'],
      distance: '2.5 km away',
      duration: '2 days',
      date: 'Nov 14-16'
    },
    {
      id: 2,
      name: 'Sedan',
      type: 'Petrol',
      seats: 3,
      location: 'Kandy, Sri Lanka',
      price: 2800,
      rating: 4.6,
      available: true,
      image: 'https://images.unsplash.com/photo-1583121274602-3e2820c6988f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      features: ['Spacious', 'Comfortable Seats', 'City Rides'],
      distance: '3.2 km away',
      duration: '3 days',
      date: 'Nov 15-18'
    },
    {
      id: 3,
      name: 'Sedan',
      type: 'Electric',
      seats: 3,
      location: 'Galle, Sri Lanka',
      price: 3200,
      rating: 4.9,
      available: true,
      image: 'https://images.unsplash.com/photo-1600891964098-1c0f0a5d0a1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      features: ['Eco-friendly', 'Quiet', 'Modern Design'],
      distance: '1.8 km away',
      duration: '2 days',
      date: 'Nov 14-16'
    },
    {
      id: 4,
      name: 'Sedan',
      type: 'Petrol',
      seats: 3,
      location: 'Negombo, Sri Lanka',
      price: 2300,
      rating: 4.5,
      available: true,
      image: 'https://images.unsplash.com/photo-1583121274602-3e2820c6988f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      features: ['Affordable', 'Reliable', 'City Rides'],
      distance: '4.1 km away',
      duration: '1 day',
      date: 'Nov 15'
    }
  ];

  // Search suggestions
  const searchSuggestions = [
    'Colombo', 'Kandy', 'Galle', 'Negombo', 'Electric', 'Petrol',
    'AC', 'GPS', 'Spacious', 'Comfortable', 'Eco-friendly'
  ];

  // Filter and search with animation
  useEffect(() => {
    setIsSearching(true);

    const timer = setTimeout(() => {
      const filtered = cars.filter(car => {
        const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             car.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             car.features.some(feature => feature.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesFilter = activeFilter === 'all' || car.type.toLowerCase() === activeFilter.toLowerCase();
        return matchesSearch && matchesFilter;
      });
      setFilteredCars(filtered);
      setIsSearching(false);
    }, 300); // Small delay for smooth animation

    return () => clearTimeout(timer);
  }, [searchQuery, activeFilter]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setShowSuggestions(value.length > 0);
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setShowSuggestions(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top Bar */}
      <div className="bg-gray-900 bg-opacity-80 text-white text-sm backdrop-blur-sm">
        <div className="w-full">
          <div className="flex justify-between items-center py-2">
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <FiPhone className="mr-2" size={14} />
                <span>+94 11 234 5678</span>
              </div>
              <div className="flex items-center">
                <FiMail className="mr-2" size={14} />
                <span>info@rentmycar.com</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span>Follow us:</span>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <FiFacebook size={16} />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <FiInstagram size={16} />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <FiTwitter size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header/Navigation */}
      <header className="bg-white bg-opacity-90 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-white border-opacity-20">
        <div className="w-full">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <span className="text-3xl font-bold text-blue-600 tracking-tight">RentMyCar</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
              </Link>
              <Link to="/cars" className="text-blue-600 font-medium transition-colors duration-200 relative group">
                Our Fleet
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600"></span>
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                About
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                Contact
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
              </Link>
              <div className="flex items-center space-x-3 ml-4">
                <button className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                  <FiUser size={20} />
                </button>
                <Link
                  to="/cars"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Book Now
                </Link>
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setActiveFilter('all')} // Simplified for mobile
                className="text-gray-700 focus:outline-none p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 18L9 12L15 6" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search and Filter */}
      <div className="border-b border-gray-200 py-3">
        <div className="relative max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
            {/* Calendar Image - Left Side */}
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="w-56 h-56 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-500">
                  <img
                    src="https://images.unsplash.com/photo-1501139083538-0139583c060f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                    alt="Travel Calendar"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-600 bg-opacity-60 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <div className="flex items-center mb-1">
                      <FiCalendar className="mr-2 text-lg" />
                      <span className="text-xs font-medium">Available Dates</span>
                    </div>
                    <p className="text-xs opacity-90">Check real-time availability</p>
                  </div>
                </div>

                {/* Floating calendar elements */}
                <div className="absolute -top-1 -right-1 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center calendar-float">
                  <FiCalendar className="text-blue-600 text-sm" />
                </div>

                <div className="absolute -bottom-1 -left-1 w-6 h-6 bg-yellow-400 rounded-full shadow-md flex items-center justify-center calendar-pulse">
                  <FiClock className="text-yellow-900 text-xs" />
                </div>
              </div>
            </div>

            {/* Search Form - Takes remaining space */}
            <div className="lg:col-span-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by name, location, or features..."
                  className={`w-full pl-10 pr-10 py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all duration-200 ${
                    searchQuery ? 'border-blue-400 bg-blue-50' : 'border-gray-300'
                  }`}
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onFocus={() => setShowSuggestions(searchQuery.length > 0)}
                />
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <FiX size={16} />
                  </button>
                )}
              </div>

              {/* Search Suggestions */}
              {showSuggestions && searchQuery && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto animate-fadeIn">
                  {searchSuggestions
                    .filter(suggestion =>
                      suggestion.toLowerCase().includes(searchQuery.toLowerCase()) &&
                      suggestion.toLowerCase() !== searchQuery.toLowerCase()
                    )
                    .slice(0, 5)
                    .map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="w-full px-4 py-2 text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none border-b border-gray-100 last:border-b-0"
                      >
                        <div className="flex items-center">
                          <FiSearch className="text-gray-400 mr-2" size={14} />
                          <span className="text-sm">{suggestion}</span>
                        </div>
                      </button>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow w-full">
        {/* Filter Chips */}
        <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
          {[
            { key: 'all', label: 'All', icon: null },
            { key: 'electric', label: 'Electric', icon: <FiZap className="mr-1" size={12} /> },
            { key: 'petrol', label: 'Petrol', icon: <FiDroplet className="mr-1" size={12} /> },
            { key: 'automatic', label: 'Automatic', icon: null },
            { key: 'manual', label: 'Manual', icon: null }
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 transform hover:scale-105 ${
                activeFilter === filter.key
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              {filter.icon}
              {filter.label}
            </button>
          ))}
        </div>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center">
            <h2 className="text-xl font-semibold text-gray-900">
              {activeFilter === 'all' ? 'All Vehicles' : `${activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Vehicles`}
            </h2>
            {isSearching ? (
              <div className="ml-3 flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span className="ml-2 text-sm text-gray-500">Searching...</span>
              </div>
            ) : (
              <span className="ml-3 text-sm text-gray-500">
                ({filteredCars.length} {filteredCars.length === 1 ? 'vehicle' : 'vehicles'})
              </span>
            )}
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl">
            Reserve Now
          </button>
        </div>

        {/* Loading State */}
        {isSearching && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="border border-gray-200 rounded-xl overflow-hidden animate-pulse">
                <div className="h-40 bg-gray-300"></div>
                <div className="p-3">
                  <div className="h-4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded mb-3"></div>
                  <div className="flex justify-between">
                    <div className="h-4 bg-gray-300 rounded w-20"></div>
                    <div className="h-4 bg-gray-300 rounded w-16"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results State */}
        {!isSearching && filteredCars.length === 0 && searchQuery && (
          <div className="text-center py-12 animate-fadeIn">
            <div className="mb-4">
              <FiSearch className="mx-auto h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-700 mb-2">No vehicles found</h3>
            <p className="text-gray-500 mb-4">Try adjusting your search terms or filters</p>
            <button
              onClick={clearSearch}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Results Grid */}
        {!isSearching && filteredCars.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
            {filteredCars.map((car, index) => (
              <div
                key={car.id}
                className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animation: 'slideInUp 0.5s ease-out forwards'
                }}
              >
                <div className="relative h-40 bg-gray-100">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full flex items-center">
                    <FiStar className="mr-1" /> {car.rating}
                  </div>
                  {car.type === 'Electric' && (
                    <div className="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      Electric
                    </div>
                  )}
                </div>

                <div className="p-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-gray-900">{car.name}</h3>
                    <div className="flex items-center text-gray-500 text-xs">
                      <FiUsers className="mr-1" />
                      {car.seats}
                    </div>
                  </div>

                  <div className="flex items-center text-gray-500 text-xs mb-3">
                    <FiClock className="mr-1" />
                    {car.distance}
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <div className="text-gray-500">
                      <div className="font-medium">{car.duration}</div>
                      <div>{car.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900">${car.price}</div>
                      <div className="text-gray-500">total</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default TukTukListings;
