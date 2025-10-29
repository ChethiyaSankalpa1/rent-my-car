import React from 'react';
import { FiClock, FiUsers, FiMap, FiUmbrella, FiCreditCard, FiMessageCircle, FiGift } from 'react-icons/fi';
import { BsTruck } from 'react-icons/bs';

const WhyBookSection = () => {
  const features = [
    {
      id: 1,
      icon: <BsTruck className="w-8 h-8 md:w-12 md:h-12" />,
      title: 'Self-Drive or With Driver',
      color: 'text-yellow-500'
    },
    {
      id: 9,
      icon: <BsTruck className="w-8 h-8 md:w-12 md:h-12" />,
      title: 'Reliable cars',
      color: 'text-yellow-500'
    },
    {
      id: 2,
      icon: <FiClock className="w-8 h-8 md:w-12 md:h-12" />,
      title: '24/7 emergency response',
      color: 'text-yellow-500'
    },
    {
      id: 3,
      icon: <FiUsers className="w-8 h-8 md:w-12 md:h-12" />,
      title: 'Social impact',
      color: 'text-yellow-500'
    },
    {
      id: 4,
      icon: <FiMap className="w-8 h-8 md:w-12 md:h-12" />,
      title: 'Attractions map access',
      color: 'text-yellow-500'
    },
    {
      id: 5,
      icon: <FiUmbrella className="w-8 h-8 md:w-12 md:h-12" />,
      title: 'Comprehensive insurance',
      color: 'text-yellow-500'
    },
    {
      id: 6,
      icon: <FiCreditCard className="w-8 h-8 md:w-12 md:h-12" />,
      title: "Valid local driver's licence",
      color: 'text-yellow-500'
    },
    {
      id: 7,
      icon: <FiMessageCircle className="w-8 h-8 md:w-12 md:h-12" />,
      title: 'Itinerary advice',
      color: 'text-yellow-500'
    },
    {
      id: 8,
      icon: <FiGift className="w-8 h-8 md:w-12 md:h-12" />,
      title: 'Phone chargers, speakers, & more',
      color: 'text-yellow-500'
    }
  ];

  return (
    <section className="w-full bg-white py-8 md:py-16 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h3 className="text-yellow-500 text-sm md:text-lg font-semibold mb-2 md:mb-3 uppercase tracking-wide">
            All Inclusive with Car Rental
          </h3>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            Why Book with Us?
          </h2>
          <p className="text-gray-700 text-sm md:text-base lg:text-lg max-w-4xl mx-auto leading-relaxed">
            When you book with RentMyCar.com everything is included. Simply show up and we take care of the rest.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
          {features.map((feature) => (
            <div 
              key={feature.id} 
              className="flex flex-col items-center text-center p-3 md:p-6 rounded-xl hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-lg"
            >
              {/* Icon with Yellow Circle Background */}
              <div className="mb-2 md:mb-4 p-2 md:p-4 bg-yellow-50 rounded-full">
                <div className={feature.color}>
                  {feature.icon}
                </div>
              </div>
              
              {/* Title */}
              <h3 className="text-gray-900 font-semibold text-xs md:text-sm lg:text-base leading-snug">
                {feature.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-8 md:mt-12">
          <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-6 md:px-10 py-3 md:py-4 rounded-lg text-sm md:text-base lg:text-lg font-bold transition-all duration-200 transform hover:scale-105 shadow-lg w-full md:w-auto">
            Book Your Car Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyBookSection;
