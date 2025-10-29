import React from 'react';

const BlogSection = () => {
  const articles = [
    {
      id: 1,
      title: 'Best Car Rental Tips for Sri Lanka 2025',
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'Planning your Sri Lanka road trip? Get expert tips on car rentals, driving conditions, must-visit routes, and essential documents you need for an amazing journey...',
      link: '#'
    },
    {
      id: 2,
      title: 'Exploring Sri Lanka by Car: Complete Guide',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'Discover the freedom of self-drive car rentals in Sri Lanka. Learn about the best routes, scenic drives, fuel stations, and safety tips for your adventure...',
      link: '#'
    },
    {
      id: 3,
      title: 'Car Rental Costs in Sri Lanka: Budget Guide',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'Planning your budget? Learn about daily car rental rates, fuel costs, insurance options, and hidden fees. Get transparent pricing for your Sri Lanka car rental experience...',
      link: '#'
    },
    {
      id: 4,
      title: 'Top 10 Scenic Driving Routes in Sri Lanka',
      image: 'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      excerpt: 'Experience breathtaking mountain passes, coastal highways, and tea plantation roads. Discover the most stunning self-drive routes across Sri Lanka for an unforgettable journey...',
      link: '#'
    }
  ];

  return (
    <section className="w-full bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h3 className="text-yellow-500 text-lg font-semibold mb-3 uppercase tracking-wide">
            Our Blog
          </h3>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Read Our Latest Articles
          </h2>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article) => (
            <div 
              key={article.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Article Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
                {/* Overlay with logo */}
                <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                  <div className="bg-black bg-opacity-60 px-4 py-2 rounded-lg">
                    <p className="text-white font-bold text-sm">RentMy<span className="text-yellow-400">Car</span></p>
                  </div>
                </div>
              </div>

              {/* Article Content */}
              <div className="p-5">
                <h3 className="text-gray-900 font-bold text-base mb-3 leading-snug hover:text-blue-600 transition-colors cursor-pointer">
                  {article.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {article.excerpt}
                </p>
                <a 
                  href={article.link}
                  className="text-blue-600 hover:text-blue-800 text-sm font-semibold flex items-center transition-colors"
                >
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-10">
          <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-10 py-3 rounded-lg text-base font-bold transition-all duration-200 transform hover:scale-105 shadow-lg">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
