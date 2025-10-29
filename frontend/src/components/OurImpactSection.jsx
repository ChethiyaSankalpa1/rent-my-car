import React from 'react';
import { FiDollarSign, FiUsers, FiCheckCircle } from 'react-icons/fi';

const OurImpactSection = () => {
  const impactStats = [
    {
      id: 1,
      icon: <FiDollarSign className="w-12 h-12" />,
      number: '$3,689,158',
      description: 'Paid to car owners (so far!)',
    },
    {
      id: 2,
      icon: <FiUsers className="w-12 h-12" />,
      number: '600+',
      description: 'Car owners & their families supported',
    },
    {
      id: 3,
      icon: <FiCheckCircle className="w-12 h-12" />,
      number: '100%',
      description: 'Carbon neutral',
    }
  ];

  return (
    <section className="relative w-full bg-gradient-to-br from-yellow-400 to-yellow-500 py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h3 className="text-gray-900 text-sm md:text-base font-semibold mb-2 md:mb-3 uppercase tracking-wide">
            Make a Difference
          </h3>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6">
            Our Impact
          </h2>
          <p className="text-gray-800 text-sm md:text-base lg:text-lg max-w-4xl mx-auto leading-relaxed">
            We're a social enterprise. When you rent with us, you're helping a local family attain a better life. We work with local car owners across Sri Lanka, providing them with stable income and supporting their journey to financial independence.
          </p>
        </div>

        {/* Impact Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mt-8 md:mt-12">
          {impactStats.map((stat) => (
            <div 
              key={stat.id}
              className="bg-gray-900/90 backdrop-blur-sm border border-gray-900 rounded-lg p-6 md:p-8 text-center transition-all duration-300 hover:bg-black"
            >
              {/* Icon */}
              <div className="flex justify-center mb-3 md:mb-4">
                <div className="text-yellow-400 scale-75 md:scale-100">
                  {stat.icon}
                </div>
              </div>

              {/* Number */}
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-400 mb-2 md:mb-3">
                {stat.number}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-sm md:text-base font-medium leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-8 md:mt-12">
          <p className="text-gray-900 text-sm md:text-base lg:text-lg font-medium mb-4 md:mb-6">
            Join us in making a positive impact on local communities
          </p>
          <button className="bg-gray-900 hover:bg-black text-yellow-400 px-6 md:px-10 py-3 md:py-4 rounded-md text-sm md:text-base lg:text-lg font-semibold transition-all duration-200 shadow-lg w-full md:w-auto">
            Rent & Make a Difference
          </button>
        </div>
      </div>

    </section>
  );
};

export default OurImpactSection;
