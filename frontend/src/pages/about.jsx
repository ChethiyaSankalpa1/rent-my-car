import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')"}}>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white">About Us</h1>
        </div>
        {/* Paintbrush Effect Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 20">
            <path d="M0,20 Q150,2 300,10 T600,12 T900,8 T1200,20 L1200,0 L0,0 Z" fill="rgba(0,0,0,0.5)" />
          </svg>
        </div>
      </section>

      {/* Social Business Section */}
      <section className="w-full bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-blue-500 text-lg font-semibold mb-4 uppercase tracking-wide">
              Nurturing Communities
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              Social Business
            </h3>
          </div>

          <div className="space-y-6 text-gray-700 leading-relaxed text-base">
            <p>
              We help local tuktuk owners earn extra income by matching them with avid travellers (like you) who want a self-driving adventure like no other. We get YOU behind the handlebars of late model tuktuks so you can explore Sri Lanka like a local!
            </p>
            <p>
              As a social business, we pay people above the regular rate to ensure we are giving back to the community where we can. We have a fair contract with the local tuktuk owners so we can help them put food on the table for their families and we pay them up to 5 times what they would otherwise get for their vehicle.
            </p>
            <p>
              In Sri Lanka, there are about 1.5 million tuktuks and most of them are still on financial loans that the drivers are trying to repay (a new tuktuk costs almost $5000 due to high government taxes). We're not doing a huge amount, but hopefully, with every hire, we are making a small dent to help these people. We are a company that is trying it's best to help local people support their own families. When you rent with us, the difference you make in the lives of the local tuktuk owners is substantial!
            </p>
            <p>
              Find out how tuktukrental is helping to <a href="#" className="text-blue-600 hover:underline font-semibold">give back to Sri Lanka</a> and how you can get involved.
            </p>
          </div>
        </div>
      </section>

      {/* Teal Background Section */}
      <section className="w-full bg-teal-700 py-12 px-6 relative">
        {/* Paintbrush Effect Top */}
        <div className="absolute top-0 left-0 right-0 h-12">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 20">
            <path d="M0,0 Q150,18 300,10 T600,8 T900,12 T1200,0 L1200,20 L0,20 Z" fill="white" />
          </svg>
        </div>

        <div className="max-w-5xl mx-auto text-white text-center pt-8">
          <p className="text-lg leading-relaxed">
            We have expanded from the original tuktuk rental company in 2014 to a fully resourced operation today featuring a custom tuktuk app (with 1000+ off the beaten track locations), social group chat with all other customers on the road, extra's to make you comfortable and 24/7 extensive on the road support.
          </p>
        </div>

        {/* Paintbrush Effect Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-12">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 20">
            <path d="M0,20 Q150,2 300,10 T600,12 T900,8 T1200,20 L1200,0 L0,0 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Authentic Travel Section */}
      <section className="w-full bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-blue-500 text-lg font-semibold mb-4 uppercase tracking-wide">
              Embrace Authenticity
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              Authentic Travel with Tuktuk Rental
            </h3>
          </div>

          <div className="space-y-6 text-gray-700 leading-relaxed text-base mb-12">
            <p>
              We believe the best way to travel anywhere in the world is like a local, and that the best and most fulfilling memories start with you <a href="#" className="text-blue-600 hover:underline font-semibold">choosing your own adventure</a>. So what better way to travel like a local and choose your adventure than in the driving seat of your very own tuktuk?
            </p>
            <p>
              TukTuk Rental is now based in Katunayake, Sri Lanka. We work hard behind the scenes to make renting a tuktuk in Sri Lanka as easy as possible. We source late model and reliable tuktuks and sort out all the paperwork so you can turn up and go. At its core, the business is an online platform that links tourists with local tuktuk owners.
            </p>
          </div>

          <div className="text-center">
            <button className="bg-teal-700 hover:bg-teal-800 text-white px-12 py-4 rounded-lg text-lg font-bold transition-all duration-200 transform hover:scale-105 shadow-lg">
              RESERVE YOUR TUKTUK !
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;