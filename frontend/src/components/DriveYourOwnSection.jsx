import React from 'react';

const DriveYourOwnSection = () => {
  return (
    <section className="w-full bg-white py-8 md:py-16 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h3 className="text-yellow-500 text-sm md:text-lg font-medium mb-2 uppercase tracking-wide">
            Embark on an unforgettable adventure
          </h3>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            Rent a Car Your Way
          </h2>
          <p className="text-gray-700 text-sm md:text-base lg:text-lg max-w-3xl mx-auto mb-3 md:mb-4">
            <strong>Self-Drive or With Driver</strong> - You Choose! Both options available for your perfect journey.
          </p>
          <p className="text-gray-700 text-sm md:text-base lg:text-lg max-w-4xl mx-auto">
            <span className="font-semibold text-yellow-600">Self-Drive:</span> Take control and explore at your own pace. <span className="font-semibold text-yellow-600">With Driver:</span> Sit back, relax, and let our professional drivers handle the roads while you enjoy the scenery.
          </p>
        </div>

        {/* Three Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-8 md:mt-12">
          {/* Freedom To Explore */}
          <div className="text-center">
            <div className="relative mb-6">
              <div className="overflow-hidden rounded-lg shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1485291571150-772bcfc10da5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Freedom To Explore"
                  className="w-full h-48 md:h-64 object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <div className="bg-yellow-500 text-gray-900 px-3 md:px-4 py-1.5 md:py-2 rounded-lg font-bold text-base md:text-xl">
                    car
                  </div>
                </div>
              </div>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">Freedom To Explore</h3>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
              Your car adventure allows you to get off the beaten path and explore the hidden beauty of Sri Lanka. 
              Experience the true Sri Lanka!
            </p>
          </div>

          {/* Hassle Free */}
          <div className="text-center">
            <div className="relative mb-6">
              <div className="overflow-hidden rounded-lg shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Hassle Free"
                  className="w-full h-48 md:h-64 object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <div className="bg-gray-900 text-yellow-400 px-3 md:px-4 py-1.5 md:py-2 rounded-lg font-bold text-base md:text-xl">
                    car
                  </div>
                </div>
              </div>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">Hassle Free</h3>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
              Whether you're travelling into the serene mountains or the sun-kissed beach roads, our cars provide a smooth and reliable ride everywhere.
            </p>
          </div>

          {/* Social Impact */}
          <div className="text-center">
            <div className="relative mb-6">
              <div className="overflow-hidden rounded-lg shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Social Impact"
                  className="w-full h-48 md:h-64 object-cover"
                />
                <div className="absolute bottom-4 right-4">
                  <div className="bg-yellow-400 text-gray-900 px-3 md:px-4 py-1.5 md:py-2 rounded-lg font-bold text-base md:text-xl">
                    RentMy<span className="text-red-600">Car</span>.com
                  </div>
                </div>
              </div>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">Social Impact</h3>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
              RentMyCar.com empowers the community by providing access to income from the thriving tourism industry.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DriveYourOwnSection;
