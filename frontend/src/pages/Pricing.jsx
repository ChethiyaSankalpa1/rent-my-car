import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Pricing = () => {
  const valuePropositions = [
    "Quality cars rented from the local community to boost their income.",
    "Comprehensive insurance covering ALL parties.",
    "Locally & Internationally approved licenses are ready for your arrival.",
    "Comprehensive Driving Lesson. Continue the lesson till you are confident to hit the road comfortably.",
    "On-the-road travel kit.",
    "100% Carbon Neutral (we offset all km's!)",
    "Repair costs are covered while you're on the road.",
    "Unlimited km's.",
    "Pick-up and drop-off locations ALL across the island.",
    "Easy online payment options and digital deposit refunds (PayPal or credit card)."
  ];

  const pricingData = [
    {
      id: 1,
      model: 'CONVERTIBLE',
      gearbox: 'Manual',
      image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      prices: { '2-13': 24, '14-22': 22, '23-38': 20, '39-55': 18, '56-365': 16 },
      deposit: 150
    },
    {
      id: 2,
      model: 'MAHINDRA ELECTRIC',
      gearbox: 'Automatic',
      image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      prices: { '2-13': 26, '14-22': 24, '23-38': 22, '39-55': 20, '56-365': 18 },
      deposit: 150
    },
    {
      id: 3,
      model: 'MAXIMA CONVERTIBLE - CAMBODIA',
      gearbox: 'Manual',
      image: 'https://images.unsplash.com/photo-1528127269322-539801943592?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      prices: { '2-13': 24, '14-22': 22, '23-38': 20, '39-55': 18, '56-365': 16 },
      deposit: 150
    },
    {
      id: 4,
      model: 'MAXIMA - CAMBODIA',
      gearbox: 'Manual',
      image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      prices: { '2-13': 22, '14-22': 20, '23-38': 18, '39-55': 16, '56-365': 14 },
      deposit: 150
    },
    {
      id: 5,
      model: 'MOTORCYCLE',
      gearbox: 'Manual',
      image: 'https://images.unsplash.com/photo-1558981852-426c6c22a060?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      prices: { '2-13': 20, '14-22': 10, '23-38': 9, '39-55': 8, '56-365': 7 },
      deposit: 150
    },
    {
      id: 6,
      model: 'REGULAR SEDAN',
      gearbox: 'Manual',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      prices: { '2-13': 22, '14-22': 20, '23-38': 18, '39-55': 16, '56-365': 14 },
      deposit: 150
    },
    {
      id: 7,
      model: 'VAN',
      gearbox: 'Manual',
      image: 'https://images.unsplash.com/photo-1578469550956-0e16b69c6a3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      prices: { '2-13': 28, '14-22': 28, '23-38': 28, '39-55': 28, '56-365': 28 },
      deposit: 150
    }
  ];

  const rentalOptions = [
    {
      id: 1,
      option: 'OBTAIN AN IDP - ONLY FOR CAMBODIA',
      price: '5 USD',
      deposit: 'NOT REQUIRED'
    },
    {
      id: 2,
      option: '[WE SUPPLY LOCAL LICENCE] WE WILL ORDER YOUR LOCAL LICENCE AND HAVE IT READY FOR YOU WHEN YOU ARRIVE (1 BUSINESS DAY).',
      price: '40 USD',
      deposit: 'NOT REQUIRED'
    },
    {
      id: 3,
      option: '[YOU SUPPLY LOCAL LICENCE] YOU HAVE AN INTERNATIONAL DRIVERS PERMIT (IDP) WITH "TYPE B" ENDORSEMENT AND WILL GO TO THE AAC IN COLOMBO AND GET YOUR OWN LOCAL LICENCE (7572.50 LKR / 21USD - APPROX 4 HOURS).',
      price: '0 USD',
      deposit: 'NOT REQUIRED'
    },
    {
      id: 4,
      option: 'BABY SEAT ($1/DAY)',
      price: '1 USD',
      deposit: 'NOT REQUIRED'
    },
    {
      id: 5,
      option: 'BIG BLUETOOTH SPEAKERS ($1/DAY)',
      price: '1 USD',
      deposit: 'NOT REQUIRED'
    },
    {
      id: 6,
      option: 'COOLER / ESKY ($1/DAY)',
      price: '1 USD',
      deposit: 'NOT REQUIRED'
    },
    {
      id: 7,
      option: 'DELIVER MY CAR FROM KANDY / HATTON / NANU OYA TO ELLA (OR REVERSE) SO I CAN TAKE THE TRAIN (EXCL. FUEL COSTS)',
      price: '49 USD',
      deposit: 'NOT REQUIRED'
    },
    {
      id: 8,
      option: 'I AM TRAVELLING WITH YOUNG CHILDREN AND WOULD LIKE TO REQUEST A CAR WITH SEATBELTS.',
      price: '0 USD',
      deposit: 'NOT REQUIRED'
    },
    {
      id: 9,
      option: 'SURFBOARD RACKS ($1/DAY)',
      price: '1 USD',
      deposit: 'NOT REQUIRED'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-64 md:h-96 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')"}}>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center px-4">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white text-center">Car Rental Pricing</h1>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 20">
            <path d="M0,20 Q150,2 300,10 T600,12 T900,8 T1200,20 L1200,0 L0,0 Z" fill="rgba(0,0,0,0.5)" />
          </svg>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-16">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-blue-500 text-sm md:text-lg font-semibold mb-3 md:mb-4 uppercase tracking-wide">
            Discover the Affordable Rates for Car Rentals!
          </h2>
          <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            Car Rental Pricing - What will it cost to rent a Car?
          </h3>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed max-w-5xl mx-auto mb-6 md:mb-8">
            Our car rental pricing tables are included below. When you book with us, our transparent pricing ensures that you know exactly what you're paying for. We take care of everything for you, including ensuring you have the right license, comprehensive insurance and 24/7 support in case you get into a spot of bother. We're committed to making your journey hassle-free. Our goal is to offer convenience and reliability through our straightforward pricing, ensuring assistance is available whenever you need it.
          </p>
          <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Car" className="w-full max-w-2xl mx-auto rounded-lg shadow-lg" />
        </div>

        {/* Value Proposition */}
        <div className="mb-8 md:mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-6 md:mb-8">OUR VALUE PROPOSITION</h3>
          <div className="bg-teal-700 text-white p-6 md:p-10 rounded-lg">
            <div className="text-4xl md:text-6xl mb-4 md:mb-6">"</div>
            <ul className="space-y-2 md:space-y-3 text-sm md:text-base">
              {valuePropositions.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="mr-2 flex-shrink-0">–</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Initial Documentation */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">INITIAL DOCUMENTATION</h3>
          <div className="text-center space-y-4">
            <p>
              <a href="#" className="text-blue-600 hover:underline font-semibold">VIDEO GUIDE TO DRIVING A CAR</a> – please watch this so you get an idea on driving a car in Sri Lanka!
            </p>
            <p>
              <a href="#" className="text-blue-600 hover:underline font-semibold">INTRO TO RENTMYCAR.COM</a> for further information about renting a car with us and driving around paradise.
            </p>
          </div>
        </div>

        {/* Adventure Platform */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">ADVENTURE PLATFORM</h3>
          <div className="bg-teal-700 text-white p-10 rounded-lg">
            <div className="text-6xl mb-6">"</div>
            <p className="text-lg leading-relaxed">
              Access our <a href="#" className="text-blue-300 hover:underline">RentMyCar.com</a> – Travel App with over 1,000 off-the-beaten locations, from waterfalls and beaches to temples and safaris. Plan your perfect itinerary with local insights and tips from seasoned travellers. Connect with fellow on-the-road customer, making it easy to organise meet-ups and share experiences. Download the limited version on <a href="#" className="text-blue-300 hover:underline">iOS</a> and <a href="#" className="text-blue-300 hover:underline">Android</a>.
            </p>
          </div>
        </div>

        {/* Inspiration */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">INSPIRATION</h3>
          <div className="text-center space-y-4">
            <p>
              <a href="#" className="text-blue-600 hover:underline font-semibold">YOUTUBE</a> playlist with videos from our customers!
            </p>
            <p>
              Our <a href="#" className="text-blue-600 hover:underline font-semibold">INSTAGRAM</a> and <a href="#" className="text-blue-600 hover:underline font-semibold">FACEBOOK</a>!
            </p>
          </div>
        </div>

        {/* Vehicle Pricing Table */}
        <div className="mb-8 md:mb-16">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
          <table className="w-full bg-white shadow-lg">
            <thead>
              <tr className="bg-teal-700 text-white">
                <th className="p-4 text-left font-bold">CAR MODEL / DAY PRICE AS</th>
                <th className="p-4 text-center font-bold">2-13 DAYS</th>
                <th className="p-4 text-center font-bold">14-22<br/>DAYS</th>
                <th className="p-4 text-center font-bold">23-38<br/>DAYS</th>
                <th className="p-4 text-center font-bold">39-55<br/>DAYS</th>
                <th className="p-4 text-center font-bold">56-365<br/>DAYS</th>
                <th className="p-4 text-center font-bold">DEPOSIT</th>
              </tr>
            </thead>
            <tbody>
              {pricingData.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">
                    <div className="flex items-center space-x-4">
                      <img src={item.image} alt={item.model} className="w-20 h-20 object-cover rounded" />
                      <div>
                        <p className="font-bold text-gray-900">{item.model}</p>
                        <p className="text-sm text-gray-600">Gearbox: {item.gearbox}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center font-semibold">{item.prices['2-13']}</td>
                  <td className="p-4 text-center font-semibold">{item.prices['14-22']}</td>
                  <td className="p-4 text-center font-semibold">{item.prices['23-38']}</td>
                  <td className="p-4 text-center font-semibold">{item.prices['39-55']}</td>
                  <td className="p-4 text-center font-semibold">{item.prices['56-365']}</td>
                  <td className="p-4 text-center font-bold">{item.deposit}<br/>USD</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          
          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {pricingData.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                <div className="bg-teal-700 text-white p-3 flex items-center space-x-3">
                  <img src={item.image} alt={item.model} className="w-16 h-16 object-cover rounded" />
                  <div>
                    <p className="font-bold text-sm">{item.model}</p>
                    <p className="text-xs opacity-90">Gearbox: {item.gearbox}</p>
                  </div>
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-gray-600 text-xs mb-1">2-13 Days</p>
                      <p className="font-bold text-gray-900">${item.prices['2-13']}/day</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-xs mb-1">14-22 Days</p>
                      <p className="font-bold text-gray-900">${item.prices['14-22']}/day</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-xs mb-1">23-38 Days</p>
                      <p className="font-bold text-gray-900">${item.prices['23-38']}/day</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-xs mb-1">39-55 Days</p>
                      <p className="font-bold text-gray-900">${item.prices['39-55']}/day</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-xs mb-1">56-365 Days</p>
                      <p className="font-bold text-gray-900">${item.prices['56-365']}/day</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-xs mb-1">Deposit</p>
                      <p className="font-bold text-teal-700">${item.deposit} USD</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rental Options Table */}
        <div className="mb-8 md:mb-16">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
          <table className="w-full bg-white shadow-lg">
            <thead>
              <tr className="bg-teal-700 text-white">
                <th className="p-4 text-left font-bold">RENTAL OPTION / DAY PRICE</th>
                <th className="p-4 text-center font-bold">1 DAY</th>
                <th className="p-4 text-center font-bold">DEPOSIT</th>
              </tr>
            </thead>
            <tbody>
              {rentalOptions.map((option) => (
                <tr key={option.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 text-gray-900">{option.option}</td>
                  <td className="p-4 text-center font-semibold text-gray-900">{option.price}</td>
                  <td className="p-4 text-center font-semibold text-gray-900">{option.deposit}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          
          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {rentalOptions.map((option) => (
              <div key={option.id} className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
                <p className="text-gray-900 text-sm font-medium mb-3">{option.option}</p>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs text-gray-600">Price</p>
                    <p className="font-bold text-teal-700">{option.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-600">Deposit</p>
                    <p className="font-semibold text-gray-900 text-sm">{option.deposit}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="bg-teal-700 hover:bg-teal-800 text-white px-8 md:px-12 py-3 md:py-4 rounded-lg text-base md:text-lg font-bold transition-all duration-200 transform hover:scale-105 shadow-lg w-full md:w-auto">
            RESERVE YOUR CAR !
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Pricing;
