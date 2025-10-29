import React, { useState } from 'react';
import { FiSearch, FiMapPin, FiCalendar, FiClock, FiStar } from 'react-icons/fi';
import { FaFacebook, FaGoogle, FaTripadvisor } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';
import DriveYourOwnSection from '../components/DriveYourOwnSection';
import VehiclesSection from '../components/VehiclesSection';
import FreeItinerarySection from '../components/FreeItinerarySection';
import VideoSection from '../components/VideoSection';
import WhyBookSection from '../components/WhyBookSection';
import OurImpactSection from '../components/OurImpactSection';
import CustomerReviewsSection from '../components/CustomerReviewsSection';
import FAQSection from '../components/FAQSection';
import heroImage from '../assets/DSC_9874.jpg.webp';

const Home = () => {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedPickupLocation, setSelectedPickupLocation] = useState('');
  const [selectedPickupDate, setSelectedPickupDate] = useState('');
  const [selectedPickupTime, setSelectedPickupTime] = useState('');
  const [selectedReturnDate, setSelectedReturnDate] = useState('');
  const [selectedReturnTime, setSelectedReturnTime] = useState('');
  const [driverOption, setDriverOption] = useState('without');

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Background Image */}
      <div className="relative w-full min-h-screen bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')"}}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        {/* Header Component */}
        <div className="absolute top-0 left-0 right-0 z-50">
          <Header />
        </div>
        

        {/* Hero Content with Yellow Booking Form */}
        <div className="absolute inset-0 flex items-center justify-center z-40 px-4 py-4">
          <div className="w-full max-w-7xl mx-auto mt-24 md:mt-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
              {/* Left Side - Yellow Booking Form - Compact Version */}
              <div className="bg-yellow-400 rounded-2xl shadow-2xl p-5 md:p-6 animate-slideInUp max-w-sm md:max-w-md mx-auto lg:mx-0 max-h-[85vh] overflow-y-auto">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Book Your Car</h2>
                
                {/* Driver Option */}
                <div className="mb-3">
                  <label className="text-gray-900 font-semibold text-sm mb-2 block">Choose Rental Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDriverOption('without')}
                      className={`px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                        driverOption === 'without'
                          ? 'bg-gray-900 text-yellow-400 shadow-lg'
                          : 'bg-white text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      🚗 Self Drive
                    </button>
                    <button
                      type="button"
                      onClick={() => setDriverOption('with')}
                      className={`px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                        driverOption === 'with'
                          ? 'bg-gray-900 text-yellow-400 shadow-lg'
                          : 'bg-white text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      👨‍✈️ With Driver
                    </button>
                  </div>
                </div>
                
                {/* Select Country */}
                <div className="mb-3">
                  <label className="flex items-center text-gray-900 font-semibold text-sm mb-1.5">
                    <FiMapPin className="mr-1.5" size={16} />
                    Select Country
                  </label>
                  <select
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900 font-medium transition-all duration-200 hover:border-yellow-400"
                  >
                    <option value="">Select Country</option>
                    <option value="sri-lanka">Sri Lanka</option>
                    <option value="cambodia">Cambodia</option>
                  </select>
                </div>

                {/* Pick-Up Information */}
                <div className="mb-3">
                  <label className="flex items-center text-gray-900 font-semibold text-sm mb-1.5">
                    <FiCalendar className="mr-1.5" size={16} />
                    Pick-Up Information
                  </label>
                  
                  <div className="space-y-2">
                    <select
                      value={selectedPickupLocation}
                      onChange={(e) => setSelectedPickupLocation(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900 font-medium transition-all duration-200 hover:border-yellow-400"
                    >
                      <option value="">Pick-Up City & Location</option>
                      <option value="colombo">Colombo</option>
                      <option value="kandy">Kandy</option>
                      <option value="galle">Galle</option>
                      <option value="negombo">Negombo</option>
                    </select>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date"
                        value={selectedPickupDate}
                        onChange={(e) => setSelectedPickupDate(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900 font-medium transition-all duration-200 hover:border-yellow-400 cursor-pointer"
                      />
                      
                      <select
                        value={selectedPickupTime}
                        onChange={(e) => setSelectedPickupTime(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900 font-medium transition-all duration-200 hover:border-yellow-400"
                      >
                        <option value="">Time</option>
                        <option value="06:00">06:00 AM</option>
                        <option value="09:00">09:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="15:00">03:00 PM</option>
                        <option value="18:00">06:00 PM</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Return Information */}
                <div className="mb-3">
                  <label className="flex items-center text-gray-900 font-semibold text-sm mb-1.5">
                    <FiClock className="mr-1.5" size={16} />
                    Return Information
                  </label>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      value={selectedReturnDate}
                      onChange={(e) => setSelectedReturnDate(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900 font-medium transition-all duration-200 hover:border-yellow-400 cursor-pointer"
                    />
                    
                    <select
                      value={selectedReturnTime}
                      onChange={(e) => setSelectedReturnTime(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900 font-medium transition-all duration-200 hover:border-yellow-400"
                    >
                      <option value="">Time</option>
                      <option value="06:00">06:00 AM</option>
                      <option value="09:00">09:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="15:00">03:00 PM</option>
                      <option value="18:00">06:00 PM</option>
                    </select>
                  </div>
                </div>

                <button className="w-full bg-gray-900 hover:bg-black text-yellow-400 px-4 py-3 rounded-lg text-sm font-bold transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center mt-2">
                  <FiSearch className="mr-2" size={18} />
                  Search Available Cars
                </button>
              </div>

              {/* Right Side - Hero Text */}
              <div className="text-white text-center lg:text-left mt-6 lg:mt-0">
                <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold mb-3 md:mb-4 animate-fadeIn">
                  TRAVEL LIKE A LOCAL, SUPPORT THE COMMUNITY
                </h1>
                <h2 className="text-xl md:text-3xl lg:text-5xl font-bold mb-4 md:mb-6 animate-slideInUp" style={{animationDelay: '0.2s'}}>
                  Rent a Car in Sri Lanka
                </h2>
                <p className="text-base md:text-xl lg:text-2xl mb-6 md:mb-8 animate-fadeIn" style={{animationDelay: '0.4s'}}>
                  Experience authentic adventures with our premium car rental service
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Drive Your Own Tuktuk Section */}
      <DriveYourOwnSection />

      {/* Testimonials Section */}
      <section className="relative bg-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Side - Review Badges */}
            <div className="flex flex-col space-y-4 md:space-y-5">
              <h3 className="text-yellow-600 text-sm md:text-base font-semibold uppercase tracking-wide text-center lg:text-left">
                Trusted by Travellers
              </h3>

              {/* Facebook Review */}
              <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg flex items-center space-x-3 md:space-x-4 transform hover:scale-105 transition-all duration-300">
                <FaFacebook className="text-blue-600 text-3xl md:text-5xl" />
                <div>
                  <div className="flex items-center mb-1">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className="text-yellow-400 fill-yellow-400" size={20} />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl font-bold text-gray-900">5.0 <span className="text-xs md:text-sm font-normal text-gray-600">score, 88 reviews</span></p>
                  <p className="text-xs md:text-sm text-gray-500">Facebook</p>
                </div>
              </div>

              {/* Google Review */}
              <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg flex items-center space-x-3 md:space-x-4 transform hover:scale-105 transition-all duration-300">
                <FaGoogle className="text-red-500 text-3xl md:text-5xl" />
                <div>
                  <div className="flex items-center mb-1">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className="text-yellow-400 fill-yellow-400" size={20} />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl font-bold text-gray-900">4.9 <span className="text-xs md:text-sm font-normal text-gray-600">score, 985 reviews</span></p>
                  <p className="text-xs md:text-sm text-gray-500">Google</p>
                </div>
              </div>

              {/* TripAdvisor Review */}
              <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg flex items-center space-x-3 md:space-x-4 transform hover:scale-105 transition-all duration-300">
                <FaTripadvisor className="text-green-500 text-3xl md:text-5xl" />
                <div>
                  <div className="flex items-center mb-1">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className="text-green-500 fill-green-500" size={20} />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl font-bold text-gray-900">5.0 <span className="text-xs md:text-sm font-normal text-gray-600">score, 289 reviews</span></p>
                  <p className="text-xs md:text-sm text-gray-500">TripAdvisor</p>
                </div>
              </div>

              {/* Customer Photos */}
              <div className="flex items-center space-x-2 md:space-x-3 justify-center lg:justify-start">
                <div className="flex -space-x-2 md:-space-x-3">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                    alt="Customer"
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 md:border-4 border-white shadow-lg"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                    alt="Customer"
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 md:border-4 border-white shadow-lg"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                    alt="Customer"
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 md:border-4 border-white shadow-lg"
                  />
                </div>
                <p className="text-xs md:text-sm text-gray-800 font-semibold">+1000 Happy Customers</p>
              </div>
            </div>

            {/* Right Side - Main Content */}
            <div>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
                Our Customers Love Us
              </h1>
              <p className="text-gray-800 text-sm md:text-base lg:text-lg leading-relaxed">
                Read our recent reviews to discover why our customers adore us. We provide unparalleled travel experiences for our guests by crafting personalized itineraries, tips on how to travel like a local, and offering round the clock planning and emergency support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicles Section with Slider */}
      <VehiclesSection />

        {/* Free Itinerary Section */}
      <FreeItinerarySection />

      {/* Video Section */}
      <VideoSection />

       {/* Why Book with Us Section */}
      <WhyBookSection />

      {/* Our Impact Section */}
      <OurImpactSection />

      {/* Customer Reviews Section */}
      <CustomerReviewsSection />

      {/* FAQ Section */}
      <FAQSection />
      

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
