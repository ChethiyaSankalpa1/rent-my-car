import React from 'react';
import { FiStar } from 'react-icons/fi';
import { FaFacebook, FaGoogle, FaTripadvisor } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: 'Sarah Johnson',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      rating: 5,
      date: 'March 2024',
      review: 'Amazing experience! The tuk-tuk was in perfect condition and driving through Sri Lanka was unforgettable. The team provided excellent support throughout our journey.',
      location: 'Colombo to Galle'
    },
    {
      id: 2,
      name: 'Michael Chen',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      rating: 5,
      date: 'February 2024',
      review: 'Best way to explore Sri Lanka! We felt like locals and discovered hidden gems we would have never found otherwise. Highly recommended!',
      location: 'Kandy Region'
    },
    {
      id: 3,
      name: 'Emma Watson',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      rating: 5,
      date: 'January 2024',
      review: 'Incredible adventure! The personalized itinerary was perfect. We loved the freedom to stop wherever we wanted and truly connect with the culture.',
      location: 'Negombo to Ella'
    },
    {
      id: 4,
      name: 'David Kumar',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      rating: 5,
      date: 'December 2023',
      review: 'The tuk-tuk was easy to drive and the customer service was outstanding. They helped us plan our route and gave us great tips about local spots.',
      location: 'Colombo City Tour'
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      rating: 5,
      date: 'November 2023',
      review: 'Such a fun and unique way to travel! We felt safe the entire time and the tuk-tuk was reliable. This made our honeymoon extra special!',
      location: 'South Coast Adventure'
    },
    {
      id: 6,
      name: 'James Wilson',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      rating: 5,
      date: 'October 2023',
      review: 'Professional service from start to finish. The tuk-tuk rental process was smooth and hassle-free. Will definitely use again on our next trip!',
      location: 'Cultural Triangle Tour'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section with Yellow Background */}
      <section className="relative bg-yellow-400 py-20 overflow-hidden">
        {/* Paintbrush Effect Top */}
        <div className="absolute top-0 left-0 right-0 h-12 bg-white">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 12">
            <path d="M0,0 Q300,12 600,6 T1200,0 L1200,12 L0,12 Z" fill="#FBBF24" />
          </svg>
        </div>

        {/* Paintbrush Effect Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gray-50">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 12">
            <path d="M0,12 Q300,0 600,6 T1200,12 L1200,0 L0,0 Z" fill="#FBBF24" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Review Badges */}
            <div className="flex flex-col space-y-6">
              <h3 className="text-blue-500 text-lg font-semibold uppercase tracking-wide text-center lg:text-left">
                Trusted by Travellers
              </h3>

              {/* Facebook Review */}
              <div className="bg-white rounded-2xl p-6 shadow-lg flex items-center space-x-4 transform hover:scale-105 transition-all duration-300">
                <FaFacebook className="text-blue-600 text-5xl" />
                <div>
                  <div className="flex items-center mb-1">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className="text-yellow-400 fill-yellow-400" size={20} />
                    ))}
                  </div>
                  <p className="text-2xl font-bold text-gray-900">5.0 <span className="text-sm font-normal text-gray-600">score, 88 reviews</span></p>
                  <p className="text-sm text-gray-500">Facebook</p>
                </div>
              </div>

              {/* Google Review */}
              <div className="bg-white rounded-2xl p-6 shadow-lg flex items-center space-x-4 transform hover:scale-105 transition-all duration-300">
                <FaGoogle className="text-red-500 text-5xl" />
                <div>
                  <div className="flex items-center mb-1">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className="text-yellow-400 fill-yellow-400" size={20} />
                    ))}
                  </div>
                  <p className="text-2xl font-bold text-gray-900">4.9 <span className="text-sm font-normal text-gray-600">score, 985 reviews</span></p>
                  <p className="text-sm text-gray-500">Google</p>
                </div>
              </div>

              {/* TripAdvisor Review */}
              <div className="bg-white rounded-2xl p-6 shadow-lg flex items-center space-x-4 transform hover:scale-105 transition-all duration-300">
                <FaTripadvisor className="text-green-500 text-5xl" />
                <div>
                  <div className="flex items-center mb-1">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className="text-green-500 fill-green-500" size={20} />
                    ))}
                  </div>
                  <p className="text-2xl font-bold text-gray-900">5.0 <span className="text-sm font-normal text-gray-600">score, 289 reviews</span></p>
                  <p className="text-sm text-gray-500">TripAdvisor</p>
                </div>
              </div>

              {/* Customer Photos */}
              <div className="flex items-center space-x-3 justify-center lg:justify-start">
                <div className="flex -space-x-3">
                  {reviews.slice(0, 3).map((review) => (
                    <img
                      key={review.id}
                      src={review.image}
                      alt={review.name}
                      className="w-12 h-12 rounded-full border-4 border-white shadow-lg"
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-800 font-semibold">+1000 Happy Customers</p>
              </div>
            </div>

            {/* Right Side - Main Content */}
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Our Customers Love Us
              </h1>
              <p className="text-gray-800 text-lg leading-relaxed">
                Read our recent reviews to discover why our customers adore us. We provide unparalleled travel experiences for our guests by crafting personalized itineraries, tips on how to travel like a local, and offering round the clock planning and emergency support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Travelers Say</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Real stories from real travelers who experienced the adventure of a lifetime with our tuk-tuk rentals.
            </p>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                {/* Header */}
                <div className="flex items-center mb-4">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{review.name}</h3>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <FiStar key={i} className="text-yellow-400 fill-yellow-400 mr-1" size={18} />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-700 mb-4 leading-relaxed">{review.review}</p>

                {/* Location */}
                <div className="flex items-center text-sm text-blue-600 font-semibold">
                  <span className="mr-2">📍</span>
                  {review.location}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-yellow-400 to-yellow-500 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready for Your Adventure?</h2>
          <p className="text-gray-800 text-lg mb-8">
            Join thousands of happy travelers and create your own unforgettable memories!
          </p>
          <button className="bg-gray-900 hover:bg-gray-800 text-white px-10 py-4 rounded-lg text-lg font-bold transition-all duration-200 transform hover:scale-105 shadow-lg">
            Book Your TukTuk Now
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Testimonials;
