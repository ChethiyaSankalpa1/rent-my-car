import React from 'react';

const VideoSection = () => {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Paintbrush Effect Top */}
      <div className="absolute top-0 left-0 right-0 h-16 z-10 bg-white">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 20">
          <path d="M0,0 Q150,18 300,10 T600,8 T900,12 T1200,0 L1200,20 L0,20 Z" fill="white" />
        </svg>
      </div>

      {/* Full Width Video Container */}
      <div className="relative w-full">
        {/* Header Overlay */}
        <div className="absolute top-20 left-0 right-0 z-20 text-center px-6 py-8">
          <h3 className="text-yellow-400 text-lg font-bold mb-2 uppercase tracking-wide drop-shadow-lg">
            Experience the Adventure
          </h3>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-2xl">
            Sri Lanka Car Travel Adventure
          </h2>
          <p className="text-white text-lg max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
            Discover breathtaking landscapes and hidden treasures
          </p>
        </div>

        {/* Full Width Auto-Playing Video */}
        <div className="relative w-full h-screen max-h-[800px] bg-gray-900">
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          >
            {/* Sri Lankan car travel adventure video */}
            <source src="https://www.pexels.com/download/video/3571264/" type="video/mp4" />
            <source src="/videos/srilankan-car-adventure.mp4" type="video/mp4" />
            <source src="/videos/srilankan-car-adventure.webm" type="video/webm" />
            {/* Fallback: Scenic car driving video */}
            <source src="https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Dark Overlay for Better Text Readability */}
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>

          {/* Bottom Text Overlay */}
          <div className="absolute bottom-20 left-0 right-0 text-center px-6 z-20">
            <p className="text-white text-3xl md:text-5xl font-bold mb-4 drop-shadow-2xl">
              Drive Your Own Adventure
            </p>
            <p className="text-yellow-400 text-lg md:text-2xl font-semibold drop-shadow-lg mb-6">
              Explore Sri Lanka's Scenic Routes & Hidden Gems
            </p>
            <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-10 py-4 rounded-full text-lg font-bold transition-all duration-200 transform hover:scale-105 shadow-2xl">
              Start Your Journey Now
            </button>
          </div>
        </div>

        {/* Stats Bar - Full Width */}
        <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 py-8">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="transform hover:scale-105 transition-all duration-200">
                <p className="text-4xl font-bold text-gray-900">1000+</p>
                <p className="text-sm text-gray-800 font-semibold uppercase tracking-wide">Happy Travelers</p>
              </div>
              <div className="transform hover:scale-105 transition-all duration-200">
                <p className="text-4xl font-bold text-gray-900">50+</p>
                <p className="text-sm text-gray-800 font-semibold uppercase tracking-wide">Cars Available</p>
              </div>
              <div className="transform hover:scale-105 transition-all duration-200">
                <p className="text-4xl font-bold text-gray-900">4.9★</p>
                <p className="text-sm text-gray-800 font-semibold uppercase tracking-wide">Average Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Paintbrush Effect Bottom */}
      <div className="relative bottom-0 left-0 right-0 h-16 bg-gray-100">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 20">
          <path d="M0,20 Q150,2 300,10 T600,12 T900,8 T1200,20 L1200,0 L0,0 Z" fill="#FBBF24" />
        </svg>
      </div>
    </section>
  );
};

export default VideoSection;
