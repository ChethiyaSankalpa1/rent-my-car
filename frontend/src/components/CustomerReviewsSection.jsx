import React from 'react';
import { FiStar } from 'react-icons/fi';
import { FaGoogle } from 'react-icons/fa';

const CustomerReviewsSection = () => {
  const reviews = [
    {
      id: 1,
      name: 'Paul "Slim Pickins"',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      rating: 5,
      text: 'Fairly easy system for booking and pickup. Car is pretty good and newer...',
      viewPost: true,
      carImage: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      initial: 'P',
      color: 'bg-purple-500'
    },
    {
      id: 2,
      name: 'Steph Unseld',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      rating: 5,
      text: 'Für 14 Tage hatten wir ein tapfer laufendes car. Wir konnten die Insel in 40km/h gemütlich, mit chaotischen...',
      viewPost: true,
      initial: 'S',
      color: 'bg-orange-500'
    },
    {
      id: 3,
      name: 'Rodney Richardson',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      rating: 5,
      text: 'I rented a car from 1st to 16th October and had a fantastic experience throughout. I was understandably...',
      viewPost: true,
      initial: 'R',
      color: 'bg-orange-500'
    },
    {
      id: 4,
      name: 'Rick Oldring',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      rating: 5,
      text: 'Super friendly staff and they were very patient with us as they taught us how to drive a car. They also made the rent...',
      viewPost: true,
      initial: 'R',
      color: 'bg-blue-500'
    },
    {
      id: 5,
      name: 'Julian Scheithout',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      rating: 5,
      text: 'We rented a car through RentMyCar for three weeks in September, and it...',
      viewPost: true,
      carImage: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      initial: 'J',
      color: 'bg-orange-500'
    },
    {
      id: 6,
      name: 'Florian Beese',
      image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      rating: 5,
      text: 'Nice experience, great support!',
      viewPost: true,
      initial: 'F',
      color: 'bg-orange-500'
    }
  ];

  return (
    <section className="w-full bg-white py-8 md:py-16 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h3 className="text-yellow-500 text-sm md:text-lg font-semibold mb-2 md:mb-3 uppercase tracking-wide">
            We've Done This Before
          </h3>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
            What RentMyCar Customers Say?
          </h2>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
          {reviews.map((review) => (
            <div 
              key={review.id}
              className="bg-white rounded-lg md:rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <div className="p-4 md:p-6">
                {/* Quote Icon */}
                <div className="text-yellow-400 text-2xl md:text-3xl font-serif leading-none mb-2">"</div>

                {/* Review Text */}
                <p className="text-gray-700 text-xs md:text-sm mb-3 leading-relaxed">
                  {review.text}
                </p>

                {/* Rating */}
                <div className="flex items-center mb-3 md:mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <FiStar key={i} className="text-yellow-400 fill-yellow-400 mr-0.5" size={12} />
                  ))}
                </div>

                {/* Author Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <img 
                      src={review.image} 
                      alt={review.name}
                      className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover mr-2 md:mr-3 border-2 border-gray-200"
                    />
                    <div>
                      <p className="font-bold text-gray-900 text-xs md:text-sm">{review.name}</p>
                      {review.viewPost && (
                        <a href="#" className="text-[10px] md:text-xs text-gray-500 hover:text-yellow-600 flex items-center">
                          view post <FaGoogle className="ml-1 text-red-500" size={8} />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className={`${review.color} text-white w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center font-bold text-xs md:text-sm shadow-sm`}>
                    {review.initial}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center">
          <button className="bg-gray-900 hover:bg-gray-800 text-white px-6 md:px-8 py-2.5 md:py-3 rounded-lg text-xs md:text-sm font-bold transition-all duration-200 transform hover:scale-105 shadow-md w-full md:w-auto">
            Load more reviews
          </button>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviewsSection;
