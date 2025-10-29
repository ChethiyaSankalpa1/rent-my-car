import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CarItineraries = () => {
  const trips = [
    {
      id: 1,
      title: 'Short Trips',
      description: 'Only got a few days? Head South along the coast and see where the road takes you. Perfect for the November to March season.',
      mapImage: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 2,
      title: 'Medium Trips',
      description: 'Maybe you\'ve got a week or two up your sleeve? Now your options really open up. Do a Southern, Central or Northern loop and see the best of Sri Lanka.',
      mapImage: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 3,
      title: 'Long Trips',
      description: 'Three weeks or more? See it all! Do the whole island, or take it slow and meander through mountain passes and untouched beaches.',
      mapImage: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')"}}>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white">Discover Sri Lanka By Car!</h1>
        </div>
        {/* Paintbrush Effect Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 20">
            <path d="M0,20 Q150,2 300,10 T600,12 T900,8 T1200,20 L1200,0 L0,0 Z" fill="rgba(0,0,0,0.5)" />
          </svg>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-blue-500 text-lg font-semibold mb-4 uppercase tracking-wide">
            Car Itineraries
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Explore Sri Lanka with car
          </h3>
          <p className="text-gray-700 text-base leading-relaxed max-w-5xl mx-auto">
            Discover the essence of Sri Lanka with RentMyCar.com, where our cars offer you an authentic and immersive way to explore this beautiful island nation. Our commitment is to tailor your journey to your unique interests and preferences, ensuring every moment is filled with wonder and excitement.
          </p>
        </div>

        {/* Why Itineraries */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-6">Why Itineraries?</h3>
          <div className="text-gray-700 leading-relaxed space-y-4">
            <p>
              When you book with us, you gain access to more than just transportation. Firstly, we provide personalized itineraries designed to showcase the best of Sri Lanka's diverse landscapes and cultural treasures. Imagine cruising through bustling cities, vibrant markets and historical landmarks await around every corner. Secondly, picture yourself leisurely navigating along coastal roads. Here, you can stop to relax on pristine beaches, kissed by the turquoise waters of the Indian Ocean.
            </p>
            <p>
              Our cars are your gateway to exploring the lush countryside. Here, verdant tea plantations and rolling hills offer breath-taking vistas at every turn. Discover the warmth of local hospitality. Throughout your adventure, we also ensure comfort and flexibility. You can experience Sri Lanka at your own pace.
            </p>
            <p>
              For those drawn to history and spirituality, our itineraries include visits to ancient temples. Therefore, archaeological sites chronicle Sri Lanka's rich cultural heritage. Here, you can feel the timeless spirituality of these sacred places. You can also marvel at the intricate craftsmanship of centuries-old architecture.
            </p>
          </div>
        </div>

        {/* Trip Types */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {trips.map((trip) => (
            <div key={trip.id} className="text-center">
              {/* Vintage Map Placeholder */}
              <div className="mb-6 bg-gray-200 rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={trip.mapImage} 
                  alt={trip.title}
                  className="w-full h-64 object-cover opacity-75"
                />
              </div>
              
              <h4 className="text-2xl font-bold text-gray-900 mb-4">{trip.title}</h4>
              <p className="text-gray-700 leading-relaxed">
                {trip.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mb-16">
          <button className="bg-teal-700 hover:bg-teal-800 text-white px-10 py-3 rounded-lg text-base font-bold transition-all duration-200 transform hover:scale-105 shadow-lg">
            RESERVE YOUR CAR !
          </button>
        </div>

        {/* Additional Content */}
        <div className="text-gray-700 leading-relaxed space-y-4">
          <p>
            At RentMyCar.com, we believe in creating unforgettable experiences for our customers. Join us on a journey through Sri Lanka's enchanting landscapes. We invite you to embark on an unforgettable odyssey filled with discoveries, connections, and cherished memories that will stay with you long after your journey ends.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CarItineraries;
