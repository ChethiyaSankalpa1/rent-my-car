import React from 'react';

const MediaCoverageSection = () => {
  const mediaItems = [
    {
      id: 1,
      title: "RentMyCar Shines in BBC's 2025 Travel Picks",
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      link: '#'
    },
    {
      id: 2,
      title: 'We drove 1500km around Sri Lanka by car',
      image: 'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      link: '#'
    },
    {
      id: 3,
      title: "A traveler's guide to Sri Lanka by car",
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      link: '#'
    },
    {
      id: 4,
      title: '$3.5 Million Paid Directly to Sri Lankan Car Rental Owners',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      link: '#'
    },
    {
      id: 5,
      title: 'RentMyCar expands to Cambodia',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      link: '#'
    },
    {
      id: 6,
      title: 'Self-Driving a Car in Sri Lanka',
      image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      link: '#'
    },
    {
      id: 7,
      title: 'Exploring Sri Lanka by car with Kids',
      image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      link: '#'
    }
  ];

  return (
    <section className="w-full bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h3 className="text-yellow-500 text-lg font-semibold mb-3 uppercase tracking-wide">
            Read About Car Rental
          </h3>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Media Coverage
          </h2>
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mediaItems.map((item) => (
            <div 
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Media Image */}
              <div className="relative h-44 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Media Content */}
              <div className="p-5 text-center">
                <h3 className="text-gray-900 font-bold text-base mb-4 leading-snug min-h-[60px] flex items-center justify-center">
                  {item.title}
                </h3>
                <a 
                  href={item.link}
                  className="inline-block bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 rounded-full text-sm font-bold transition-all duration-200 transform hover:scale-105"
                >
                  READ MORE
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 text-lg mb-4">Featured in leading travel publications worldwide</p>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-10 py-3 rounded-lg text-base font-bold transition-all duration-200 transform hover:scale-105 shadow-lg">
            View All Media
          </button>
        </div>
      </div>
    </section>
  );
};

export default MediaCoverageSection;
