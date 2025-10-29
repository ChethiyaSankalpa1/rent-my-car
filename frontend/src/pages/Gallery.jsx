import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const photos = [
  // Sri Lankan car tours and rental images
  'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80', // Car on scenic road
  'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80', // Luxury car
  'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80', // Car in nature
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80', // Sports car
  'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?auto=format&fit=crop&w=1200&q=80', // Car road trip
  'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80', // Sedan car
  'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80', // Car on mountain
  'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80', // Modern car
  'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80', // Car adventure
  'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=1200&q=80', // Electric car
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80', // Car travel
  'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80', // Convertible car
];

const Gallery = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <section className="relative h-96 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=80')"}}>
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white text-center">Car Rental Travel Photos</h1>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 20">
            <path d="M0,20 Q150,2 300,10 T600,12 T900,8 T1200,20 L1200,0 L0,0 Z" fill="rgba(0,0,0,0.5)" />
          </svg>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Section header */}
        <div className="text-center mb-10">
          <h3 className="text-blue-500 text-lg font-semibold uppercase tracking-wide mb-2">Capturing memories mile by mile</h3>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">Exploring Sri Lanka on Four Wheels</h2>
        </div>

        {/* Masonry-ish grid using CSS columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {photos.map((src, idx) => (
            <div key={idx} className="mb-6 break-inside-avoid">
              <img 
                src={src}
                alt={`car-rental-photo-${idx+1}`}
                className="w-full rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 object-cover"
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="bg-teal-700 hover:bg-teal-800 text-white px-10 py-3 rounded-full text-base font-bold transition-all duration-200 transform hover:scale-105 shadow-lg">
            RESERVE YOUR CAR !
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Gallery;
