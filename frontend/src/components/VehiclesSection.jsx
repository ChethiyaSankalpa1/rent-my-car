import React, { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const VehiclesSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const itemsPerSlide = isMobile ? 1 : 2; // Show 1 on mobile, 2 on desktop

  // Sample vehicles data with web images
  const vehicles = [
    {
      id: 1,
      name: 'WAGON R',
      type: 'AUTO',
      price: '$45/DAY',
      image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80',
      description: 'Perfect for small groups or families, the WagonR offers extra comfort with a spacious interior, smooth handling, and reliable performance for both city drives and long trips.',
      badges: ['CHEAPER', 'POPULAR'],
      features: [
        { icon: '🏄', title: 'Surf board rack', description: 'Strap your precious surfboards.' },
        { icon: '💺', title: 'Seat Belt', description: 'Add an extra buckle of protection' },
        { icon: '👶', title: 'Baby Seat', description: 'Comfortable rides for little ones.' },
        { icon: '🔊', title: 'Bluetooth speakers', description: 'Create your party on the road.' },
        { icon: '🧊', title: 'Cooler / Esky', description: 'Chilled refreshments on-the-go.' },
        { icon: '🚆', title: 'Train Transfer', description: 'Train travel while we transport your baggage.' }
      ]
    },
    {
      id: 2,
      name: 'MAXIMA',
      type: 'MANUAL',
      price: '$14/DAY',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
      description: 'Our Maxima, available only in Cambodia, is a reliable four-stroke model offering more power and extra space for a smooth and comfortable ride.',
      badges: ['BIGGER', 'BIGGER'],
      features: [
        { icon: '🏄', title: 'Surf board rack', description: 'Strap your precious surfboards.' },
        { icon: '💺', title: 'Seat Belt', description: 'Add an extra buckle of protection' },
        { icon: '👶', title: 'Baby Seat', description: 'Comfortable rides for little ones.' },
        { icon: '🔊', title: 'Bluetooth speakers', description: 'Create your party on the road.' },
        { icon: '🧊', title: 'Cooler / Esky', description: 'Chilled refreshments on-the-go.' },
        { icon: '🚆', title: 'Train Transfer', description: 'Train travel while we transport your baggage.' }
      ]
    },
    {
      id: 3,
      name: 'CLASSIC SEDAN',
      type: 'AUTO',
      price: '$35/DAY',
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80',
      description: 'Experience authentic travel with our Classic Sedan. Perfect for city exploration and cultural adventures with traditional Sri Lankan charm.',
      badges: ['AUTHENTIC', 'POPULAR'],
      features: [
        { icon: '🏄', title: 'Surf board rack', description: 'Strap your precious surfboards.' },
        { icon: '💺', title: 'Seat Belt', description: 'Add an extra buckle of protection' },
        { icon: '👶', title: 'Baby Seat', description: 'Comfortable rides for little ones.' },
        { icon: '🔊', title: 'Bluetooth speakers', description: 'Create your party on the road.' },
        { icon: '🧊', title: 'Cooler / Esky', description: 'Chilled refreshments on-the-go.' },
        { icon: '🚆', title: 'Train Transfer', description: 'Train travel while we transport your baggage.' }
      ]
    },
    {
      id: 4,
      name: 'ELECTRIC CAR',
      type: 'AUTO',
      price: '$55/DAY',
      image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80',
      description: 'Go green with our Electric Car! Eco-friendly, silent, and smooth. Perfect for environmentally conscious travelers who want to explore sustainably.',
      badges: ['ECO-FRIENDLY', 'PREMIUM'],
      features: [
        { icon: '🏄', title: 'Surf board rack', description: 'Strap your precious surfboards.' },
        { icon: '💺', title: 'Seat Belt', description: 'Add an extra buckle of protection' },
        { icon: '👶', title: 'Baby Seat', description: 'Comfortable rides for little ones.' },
        { icon: '🔊', title: 'Bluetooth speakers', description: 'Create your party on the road.' },
        { icon: '🧊', title: 'Cooler / Esky', description: 'Chilled refreshments on-the-go.' },
        { icon: '🚆', title: 'Train Transfer', description: 'Train travel while we transport your baggage.' }
      ]
    },
    {
      id: 5,
      name: 'CONVERTIBLE',
      type: 'MANUAL',
      price: '$50/DAY',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80',
      description: 'Open-top luxury! The Convertible offers an unforgettable experience with panoramic views. Feel the breeze as you cruise through stunning landscapes.',
      badges: ['LUXURY', 'POPULAR'],
      features: [
        { icon: '🏄', title: 'Surf board rack', description: 'Strap your precious surfboards.' },
        { icon: '💺', title: 'Seat Belt', description: 'Add an extra buckle of protection' },
        { icon: '👶', title: 'Baby Seat', description: 'Comfortable rides for little ones.' },
        { icon: '🔊', title: 'Bluetooth speakers', description: 'Create your party on the road.' },
        { icon: '🧊', title: 'Cooler / Esky', description: 'Chilled refreshments on-the-go.' },
        { icon: '🚆', title: 'Train Transfer', description: 'Train travel while we transport your baggage.' }
      ]
    },
    {
      id: 6,
      name: 'COMPACT CAR',
      type: 'AUTO',
      price: '$28/DAY',
      image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&q=80',
      description: 'Small but mighty! The Compact Car is perfect for solo travelers or couples. Easy to maneuver through narrow streets and tight spaces.',
      badges: ['CHEAPER', 'COMPACT'],
      features: [
        { icon: '🏄', title: 'Surf board rack', description: 'Strap your precious surfboards.' },
        { icon: '💺', title: 'Seat Belt', description: 'Add an extra buckle of protection' },
        { icon: '👶', title: 'Baby Seat', description: 'Comfortable rides for little ones.' },
        { icon: '🔊', title: 'Bluetooth speakers', description: 'Create your party on the road.' },
        { icon: '🧊', title: 'Cooler / Esky', description: 'Chilled refreshments on-the-go.' },
        { icon: '🚆', title: 'Train Transfer', description: 'Train travel while we transport your baggage.' }
      ]
    },
    {
      id: 7,
      name: 'ROYAL SEDAN',
      type: 'AUTO',
      price: '$65/DAY',
      image: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&q=80',
      description: 'Travel like royalty! Our premium Royal Sedan features leather seats, air conditioning, and advanced suspension for the ultimate comfort.',
      badges: ['LUXURY', 'PREMIUM'],
      features: [
        { icon: '🏄', title: 'Surf board rack', description: 'Strap your precious surfboards.' },
        { icon: '💺', title: 'Seat Belt', description: 'Add an extra buckle of protection' },
        { icon: '👶', title: 'Baby Seat', description: 'Comfortable rides for little ones.' },
        { icon: '🔊', title: 'Bluetooth speakers', description: 'Create your party on the road.' },
        { icon: '🧊', title: 'Cooler / Esky', description: 'Chilled refreshments on-the-go.' },
        { icon: '🚆', title: 'Train Transfer', description: 'Train travel while we transport your baggage.' }
      ]
    },
    {
      id: 8,
      name: 'ADVENTURE SUV',
      type: 'MANUAL',
      price: '$42/DAY',
      image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',
      description: 'Built for adventure! The Adventure SUV comes with reinforced suspension and all-terrain capabilities for off-road exploration.',
      badges: ['ADVENTURE', 'POPULAR'],
      features: [
        { icon: '🏄', title: 'Surf board rack', description: 'Strap your precious surfboards.' },
        { icon: '💺', title: 'Seat Belt', description: 'Add an extra buckle of protection' },
        { icon: '👶', title: 'Baby Seat', description: 'Comfortable rides for little ones.' },
        { icon: '🔊', title: 'Bluetooth speakers', description: 'Create your party on the road.' },
        { icon: '🧊', title: 'Cooler / Esky', description: 'Chilled refreshments on-the-go.' },
        { icon: '🚆', title: 'Train Transfer', description: 'Train travel while we transport your baggage.' }
      ]
    }
  ];

  const maxSlides = Math.ceil(vehicles.length / itemsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % maxSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + maxSlides) % maxSlides);
  };

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, [currentSlide]);

  return (
    <section className="w-full bg-white py-8 md:py-16 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Two Column Layout: Left Details + Right Slider */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Left Sidebar - Details Section */}
          <div className="lg:w-1/3">
            {/* Header */}
            <div className="mb-6 md:mb-8">
              <h3 className="text-yellow-500 text-sm md:text-lg font-semibold mb-2 uppercase tracking-wide">
                TRAVEL LIKE A LOCAL
              </h3>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
                Our vehicles
              </h2>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4 md:mb-6">
                Select your very own car and unleash your unique style with our diverse range of options, including the Sedan, Convertible, and the Electric Car.
              </p>
              <h4 className="text-yellow-500 text-sm md:text-lg font-bold uppercase tracking-wide mb-3 md:mb-4">
                CHOOSE YOUR EXTRAS
              </h4>
            </div>

            {/* Extras List */}
            <div className="space-y-2 md:space-y-4">
              {vehicles[0].features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-2 md:space-x-3 p-2 md:p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200">
                  <div className="text-2xl md:text-3xl flex-shrink-0">{feature.icon}</div>
                  <div>
                    <h5 className="font-semibold text-gray-900 text-xs md:text-sm mb-0.5 md:mb-1">{feature.title}</h5>
                    <p className="text-xs text-gray-600">{feature.description}</p>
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
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {vehicles.map((vehicle) => (
                  <div key={vehicle.id} className="w-full lg:w-1/2 flex-shrink-0 px-1 md:px-2">
                    <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl md:rounded-2xl shadow-2xl overflow-hidden">
                      {/* Vehicle Image with Badges */}
                      <div className="relative p-4 md:p-8">
                        <img
                          src={vehicle.image}
                          alt={vehicle.name}
                          className="w-full h-48 md:h-64 object-contain drop-shadow-2xl"
                        />
                        {/* Badges */}
                        <div className="absolute top-2 md:top-4 right-2 md:right-4 flex flex-col gap-1 md:gap-2">
                          {vehicle.badges.map((badge, index) => (
                            <div
                              key={index}
                              className={`${
                                badge === 'CHEAPER' || badge === 'POPULAR'
                                  ? 'bg-green-500'
                                  : badge === 'BIGGER'
                                  ? 'bg-red-500'
                                  : 'bg-yellow-400'
                              } text-white font-bold text-[10px] md:text-xs px-2 md:px-3 py-0.5 md:py-1 rounded-full shadow-lg`}
                            >
                              {badge}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Vehicle Details */}
                      <div className="bg-white px-4 md:px-8 py-4 md:py-6 rounded-t-xl md:rounded-t-2xl">
                        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-1 md:mb-2">{vehicle.name}</h3>
                        <p className="text-gray-900 font-bold text-lg md:text-xl lg:text-2xl mb-1 md:mb-2">FROM {vehicle.price}</p>
                        <p className="text-gray-600 font-semibold text-xs md:text-sm mb-1">[{vehicle.type}]</p>
                        <p className="text-green-600 font-medium text-xs mb-2 md:mb-4">✓ Self-Drive or With Driver Available</p>
                        <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4 md:mb-6">
                          {vehicle.description}
                        </p>
                        <button className="bg-gray-900 hover:bg-gray-800 text-white font-bold px-4 md:px-8 py-3 md:py-4 rounded-lg text-sm md:text-base transition-all duration-200 transform hover:scale-105 shadow-lg w-full">
                          RESERVE YOUR CAR !
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 bg-white hover:bg-gray-100 text-gray-900 p-2 md:p-3 rounded-full shadow-lg transition-all duration-200 transform hover:scale-110 z-10"
              aria-label="Previous vehicle"
            >
              <FiChevronLeft size={20} className="md:w-6 md:h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 bg-white hover:bg-gray-100 text-gray-900 p-2 md:p-3 rounded-full shadow-lg transition-all duration-200 transform hover:scale-110 z-10"
              aria-label="Next vehicle"
            >
              <FiChevronRight size={20} className="md:w-6 md:h-6" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-4 md:mt-6 space-x-2">
              {Array.from({ length: maxSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    currentSlide === index ? 'bg-yellow-500 w-8' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Help Section */}
            <div className="mt-6 md:mt-8 text-center">
              <div className="inline-flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 bg-gray-100 rounded-2xl md:rounded-full px-4 md:px-6 py-3">
                <p className="text-gray-900 font-semibold text-sm md:text-base">Need Help? Chat with us</p>
                <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-4 md:px-6 py-2 rounded-full text-sm md:text-base transition-all duration-200 transform hover:scale-105">
                  CHAT NOW
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VehiclesSection;
