import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FiChevronDown, FiChevronUp, FiCheck } from 'react-icons/fi';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      id: 1,
      question: 'What does your insurance cover?',
      answer: (
        <div>
          <div className="flex items-start space-x-8 mb-4">
            <div className="flex items-center space-x-2">
              <FiCheck className="text-teal-600" size={24} />
              <div className="text-center">
                <div className="text-4xl mb-1">👥</div>
                <p className="text-sm font-semibold">Your Property</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <FiCheck className="text-teal-600" size={24} />
              <div className="text-center">
                <div className="text-4xl mb-1">👥</div>
                <p className="text-sm font-semibold">3rd Party Property</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <FiCheck className="text-teal-600" size={24} />
              <div className="text-center">
                <div className="text-4xl mb-1">🚕</div>
                <p className="text-sm font-semibold">Your Property</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <FiCheck className="text-teal-600" size={24} />
              <div className="text-center">
                <div className="text-4xl mb-1">🚕</div>
                <p className="text-sm font-semibold">3rd Party Property</p>
              </div>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed">
            Our cars are equipped with all-inclusive insurance that provides protection for both car and other vehicles in the event of damage. This insurance also includes coverage for personal injuries sustained by you and your passengers (at local government hospitals), and third parties (refer to the diagram). However, we recommend getting your own Travel Insurance to cover scenarios like transportation to your home country for medical reasons and treatment in private hospitals, as our insurance doesn't include this.
          </p>
        </div>
      )
    },
    {
      id: 2,
      question: 'What about my driving licence?',
      answer: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            To drive a car in Sri Lanka, you need a Sri Lankan Recognition Permit with the appropriate endorsement on it. We can obtain this by using your International Driving Permit (IDP) if you have a B/C endorsement on it. <strong>As of 30 March 2025, the Automobile Association of Ceylon requires you to have an International Driving Permit (IDP) to process your Sri Lankan Recognition Permit.</strong>
          </p>
          <p className="text-gray-700 leading-relaxed">
            We <strong>highly recommend</strong> obtaining a physical International Driving Permit from your home country and carrying it with you while driving a car in Sri Lanka, in addition to your local driving permit (recognition permit). More information about how to get your International Driving Permit from your home country can be found <a href="#" className="text-blue-600 hover:underline">here</a>.
          </p>
          <p className="text-gray-700 leading-relaxed">
            If you are already travelling or unable to get your physical International Driving Permit from your home country, please get in touch with us, and we can guide you in the right direction.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Once you pay the $40 fee (per license), all you have to do is fill out the license form link, which comes along with the booking confirmation email, and submit it to us. Your car driving permit will be ready for you when you arrive in Sri Lanka. It's a simple process, so don't worry! Yes, of course. Just let us know 2 days before you drop off, and our driver will come to your hotel and pick up the car. Please note that there are location charges involved.
          </p>
          <p className="text-gray-700 leading-relaxed">
            For Cambodia, you'll need a 1949 International Driving Permit (IDP), your golden ticket to the open roads. Don't forget to carry it along with your original driving license from home! In Cambodia, cars fall under Category B of your IDP.
          </p>
        </div>
      )
    },
    {
      id: 3,
      question: 'Can I drop the car to a different location?',
      answer: (
        <p className="text-gray-700 leading-relaxed">
          Yes, of course. Just let us know 02 days before you drop off and and our driver will come to your hotel and pick up the car. Please note that there are location charges involved.
        </p>
      )
    },
    {
      id: 4,
      question: 'Can I pick up the car from a different location?',
      answer: (
        <p className="text-gray-700 leading-relaxed">
          Why not! One of our driving instructors will then drive the car with your licence and the necessary documentation to your hotel in the specific pick-up location, where you will receive your driving instruction.
        </p>
      )
    },
    {
      id: 5,
      question: 'What is included in the rental price?',
      answer: (
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Quality cars rented from locals to boost their income</li>
          <li>Comprehensive third party insurance</li>
          <li>Locally approved licence if applicable (Sri Lanka)</li>
          <li>Comprehensive driving lesson</li>
          <li>Unlimited km's</li>
          <li>Flexible pick-up, drop-off locations and extensions</li>
          <li>Wear and tear repairs covered while you are on the road</li>
          <li>Comprehensive road kit to make your trip more comfortable</li>
          <li>Membership at the Automobile Association of Ceylon (Sri Lanka)</li>
          <li>Integrated digital map with over 1000 location to make your trip unique!</li>
        </ul>
      )
    },
    {
      id: 6,
      question: 'Why do you have different prices for less than 4 days?',
      answer: (
        <p className="text-gray-700 leading-relaxed">
          We need to cover our costs for the comprehensive driving lesson, insurance, and maintenance regardless of rental duration. Shorter rentals have proportionally higher fixed costs, which is why the daily rate is higher for rentals under 4 days.
        </p>
      )
    },
    {
      id: 7,
      question: 'Do I need to pay in advance to secure my booking?',
      answer: (
        <p className="text-gray-700 leading-relaxed">
          Certainly! Following our social business model, we require confirmation of your payment before proceeding with renting your car from one of our exceptional local suppliers.
        </p>
      )
    },
    {
      id: 8,
      question: 'Do I get a refund if I need to cancel?',
      answer: (
        <p className="text-gray-700 leading-relaxed">
          Please refer to our <a href="#" className="text-blue-600 hover:underline font-semibold">RENTAL TERMS SUMMARY</a> for cancellation information.
        </p>
      )
    },
    {
      id: 9,
      question: 'Do you accept credit cards?',
      answer: (
        <p className="text-gray-700 leading-relaxed">
          Yes! You can make payments securely through our credit card payment gateway (Stripe) or via PayPal. If you prefer to pay by credit card through PayPal, simply proceed to the PayPal payment page and select 'Pay by Credit Card' at the bottom (refer to the image below). Please note that this feature may not be available in all countries.
        </p>
      )
    },
    {
      id: 10,
      question: 'I want to take the train between Kandy and Nuwara Eliya. Is this possible with my car?',
      answer: (
        <p className="text-gray-700 leading-relaxed">
          Yes! We have a contact who can drive your car in either direction between Kandy and Nuwara Eliya while you take the famous train trip. Get in touch with us when you book to arrange this. Train tickets also book out well in advance, so make sure you get your ticket early!
        </p>
      )
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')"}}>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white">FAQ</h1>
        </div>
        {/* Paintbrush Effect Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 20">
            <path d="M0,20 Q150,2 300,10 T600,12 T900,8 T1200,20 L1200,0 L0,0 Z" fill="rgba(0,0,0,0.5)" />
          </svg>
        </div>
      </section>

      {/* FAQ Content */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-blue-500 text-lg font-semibold mb-4 uppercase tracking-wide">
            Got Questions? Find Answers to Your Queries!
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h3>
          <p className="text-gray-700 text-base leading-relaxed max-w-4xl mx-auto">
            Here, you'll find answers to frequently asked questions about our services, including insurance coverage, rental terms, pick-up and drop-off locations, pricing, and more. Get all the details you need for a hassle-free journey with our cars. If you have any FAQs, we will help you with everything you need to know.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={faq.id} 
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-6 bg-white hover:bg-gray-50 transition-colors duration-200 text-left"
              >
                <h4 className="text-xl font-bold text-teal-700 pr-4">
                  {faq.question}
                </h4>
                {openIndex === index ? (
                  <FiChevronUp className="text-teal-700 flex-shrink-0" size={24} />
                ) : (
                  <FiChevronDown className="text-teal-700 flex-shrink-0" size={24} />
                )}
              </button>
              
              {openIndex === index && (
                <div className="p-6 pt-0 bg-white border-t border-gray-100">
                  <div className="mt-4">
                    {faq.answer}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <button className="bg-teal-700 hover:bg-teal-800 text-white px-12 py-4 rounded-lg text-lg font-bold transition-all duration-200 transform hover:scale-105 shadow-lg">
            RESERVE YOUR CAR !
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default FAQ;
