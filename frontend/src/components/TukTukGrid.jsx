import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BsWhatsapp } from 'react-icons/bs';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const TukTukGrid = ({ tuktuks }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % tuktuks.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + tuktuks.length) % tuktuks.length);
  };

  const extras = [
    { icon: '🏄', title: 'Surf board rack', description: 'Strap your precious surfboards.' },
    { icon: '💺', title: 'Seat Belt', description: 'Add an extra buckle of protection' },
    { icon: '👶', title: 'Baby Seat', description: 'Comfortable rides for little ones.' },
    { icon: '🔊', title: 'Bluetooth speakers', description: 'Create your party on the road.' },
    { icon: '🧊', title: 'Cooler / Esky', description: 'Chilled refreshments on-the-go.' },
    { icon: '🚆', title: 'Train Transfer', description: 'Train travel while we transport your baggage.' }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Left Sidebar - Choose Your Extras */}
      <div className="lg:w-1/3">
        <h3 className="text-blue-500 text-lg font-bold uppercase tracking-wide mb-6">
          CHOOSE YOUR EXTRAS
        </h3>
        <div className="space-y-4">
          {extras.map((extra, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200">
              <div className="text-3xl flex-shrink-0">{extra.icon}</div>
              <div>
                <h5 className="font-semibold text-gray-900 text-sm mb-1">{extra.title}</h5>
                <p className="text-xs text-gray-600">{extra.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side - Vehicle Slider */}
      <div className="lg:w-2/3 relative">
        <div className="overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {tuktuks.map((tuktuk) => (
              <div key={tuktuk.id} className="w-full flex-shrink-0 px-2">
                <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl shadow-2xl overflow-hidden">
                  {/* Vehicle Image with Badges */}
                  <div className="relative p-6 pb-4">
                    <img 
                      src={tuktuk.image} 
                      alt={tuktuk.name}
                      className="w-full h-48 object-contain drop-shadow-2xl"
                    />
                    {/* Badges */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
                      {tuktuk.badges?.map((badge, index) => (
                        <div
                          key={index}
                          className={`${
                            badge === 'CHEAPER' || badge === 'POPULAR'
                              ? 'bg-green-500'
                              : badge === 'BIGGER'
                              ? 'bg-red-500'
                              : 'bg-yellow-400'
                          } text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg`}
                        >
                          {badge}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Vehicle Details */}
                  <div className="bg-white px-6 py-5 rounded-t-2xl">
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{tuktuk.name}</h3>
                    <p className="text-yellow-500 font-bold text-xl mb-1">FROM ${tuktuk.price}/DAY</p>
                    <p className="text-blue-600 font-semibold text-sm mb-3">[{tuktuk.type?.toUpperCase() || 'AUTO'}]</p>
                    <p className="text-gray-700 text-sm leading-relaxed mb-4">
                      {tuktuk.description || `Perfect for ${tuktuk.seats} passengers. ${tuktuk.features.join(', ')}.`}
                    </p>

                    {/* Bottom Section */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      {/* WhatsApp Chat */}
                      <div className="flex items-center space-x-2">
                        <div className="bg-green-500 p-2 rounded-full">
                          <BsWhatsapp className="text-white text-xl" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Need Help? Chat with</p>
                          <p className="text-xs font-semibold text-gray-900">us</p>
                        </div>
                      </div>

                      {/* Reserve Button */}
                      <Link
                        to={`/book/${tuktuk.id}`}
                        className={`px-4 py-2 rounded-lg font-bold text-xs transition-all duration-200 transform hover:scale-105 ${
                          tuktuk.available
                            ? 'bg-gray-900 hover:bg-gray-800 text-white shadow-lg'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {tuktuk.available ? 'RESERVE YOUR CAR!' : 'UNAVAILABLE'}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white hover:bg-gray-100 text-gray-900 p-3 rounded-full shadow-lg transition-all duration-200 transform hover:scale-110 z-10"
          aria-label="Previous vehicle"
        >
          <FiChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white hover:bg-gray-100 text-gray-900 p-3 rounded-full shadow-lg transition-all duration-200 transform hover:scale-110 z-10"
          aria-label="Next vehicle"
        >
          <FiChevronRight size={24} />
        </button>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-6 space-x-2">
          {tuktuks.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                currentIndex === index ? 'bg-blue-600 w-8' : 'bg-gray-300'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TukTukGrid;
