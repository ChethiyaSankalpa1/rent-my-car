import React from 'react';

const FreeItinerarySection = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Angela',
      role: 'Customer Experience Manager',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 2,
      name: 'Raveen',
      role: 'Marketing & Partnerships Manager',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 3,
      name: 'Chamathka',
      role: 'Customer Experience Creator',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <section className="w-full bg-gradient-to-br from-yellow-50 to-yellow-100 py-8 md:py-16 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h3 className="text-yellow-500 text-sm md:text-lg font-semibold mb-2 md:mb-3 uppercase tracking-wide">
            Free Trip Planning
          </h3>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            Want Free Itinerary Advice?
          </h2>
          <p className="text-gray-700 text-sm md:text-base lg:text-lg max-w-4xl mx-auto leading-relaxed">
            Our car rental team is passionate about Sri Lanka and helping you experience it authentically. Whether you're renting a car or not, you can book a free travel advice meeting with our experienced team.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row justify-center items-stretch gap-3 md:gap-4 mb-12 md:mb-16">
          <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 md:px-6 py-3 md:py-3.5 rounded-lg font-bold text-xs md:text-sm uppercase tracking-wide transition-all duration-200 shadow-md flex items-center justify-center">
            Book Travel Advice - Sri Lanka 🇱🇰
          </button>
          <button className="bg-gray-900 hover:bg-black text-yellow-400 px-4 md:px-6 py-3 md:py-3.5 rounded-lg font-bold text-xs md:text-sm uppercase tracking-wide transition-all duration-200 shadow-md flex items-center justify-center">
            Contact Our Team
          </button>
          <button className="bg-gray-900 hover:bg-black text-yellow-400 px-4 md:px-6 py-3 md:py-3.5 rounded-lg font-bold text-xs md:text-sm uppercase tracking-wide transition-all duration-200 shadow-md">
            Ask Question
          </button>
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {teamMembers.map((member) => (
            <div key={member.id} className="text-center">
              {/* Circular Image */}
              <div className="mb-4 md:mb-6 flex justify-center">
                <div className="relative w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover shadow-lg border-4 md:border-6 lg:border-8 border-yellow-400"
                  />
                </div>
              </div>
              
              {/* Member Info */}
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900 mb-1 md:mb-2">{member.name}</h3>
              <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* WhatsApp Chat Button (Fixed Position) */}
      {/* <div className="fixed bottom-8 right-8 z-50">
        <div className="flex items-center space-x-3 bg-white rounded-full shadow-2xl p-2 pr-4">
          <div className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full cursor-pointer transition-all duration-200 transform hover:scale-110">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </div>
          <div>
            <p className="text-xs text-gray-600">Need Help? Chat with</p>
            <p className="text-sm font-bold text-gray-900">us</p>
          </div>
          <div className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 py-2 rounded-full font-bold text-sm cursor-pointer transition-all duration-200">
            CHAT NOW
          </div>
        </div>
      </div>*/}
    </section> 
  );
};

export default FreeItinerarySection;
