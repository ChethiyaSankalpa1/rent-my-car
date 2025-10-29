import React, { useState } from 'react';
import { FiPlus, FiMinus } from 'react-icons/fi';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      id: 1,
      question: 'What does our insurance cover?',
      answer: 'Our cars are equipped with all-inclusive insurance that provides protection for both car and other vehicles in the event of damage. This insurance also includes coverage for personal injuries sustained by you, your passengers, and third parties. Nevertheless, we advise obtaining your own Travel Insurance to account for situations like being transported to your home country for medical reasons, as this scenario is not within the coverage.'
    },
    {
      id: 2,
      question: 'Can I drop the car to a different location?',
      answer: 'Yes, you can drop off the car at a different location. We offer flexible drop-off options at various locations across Sri Lanka. Additional fees may apply depending on the distance and location.'
    },
    {
      id: 3,
      question: 'What driving licence do I need to drive a car?',
      answer: 'You need a valid international driving permit (IDP) along with your regular driver\'s license. We also provide assistance in obtaining a temporary Sri Lankan driving license if needed.'
    },
    {
      id: 4,
      question: 'Can I pick up the car from a different location?',
      answer: 'Yes, we offer pick-up services from multiple locations including airports, hotels, and major cities. Please inform us in advance so we can arrange the pickup at your preferred location.'
    },
    {
      id: 5,
      question: 'What is included in the rental price?',
      answer: 'The rental price includes comprehensive insurance, 24/7 roadside assistance, basic maintenance, unlimited mileage, attractions map, phone chargers, speakers, and emergency support. Fuel is not included.'
    },
    {
      id: 6,
      question: 'Why do you have different prices for less than 4 days?',
      answer: 'Short-term rentals require additional administrative work and vehicle preparation. The pricing structure ensures we can maintain our high-quality service standards for all rental durations.'
    },
    {
      id: 7,
      question: 'What happens if my car gets stolen?',
      answer: 'Our comprehensive insurance covers theft. You must report the incident to local police immediately and notify us within 24 hours. We will assist with all necessary procedures and provide a replacement vehicle if available.'
    },
    {
      id: 8,
      question: 'What happens if my accessories get stolen?',
      answer: 'Accessories such as phone chargers, speakers, and other provided items are your responsibility during the rental period. If stolen, you will need to compensate for the replacement cost. We recommend keeping all accessories secure when not in use.'
    },
    {
      id: 9,
      question: 'Do I need to pay in advance to secure my booking?',
      answer: 'Yes, we require a deposit to secure your booking. The remaining balance can be paid upon pickup. We accept various payment methods including credit cards, bank transfers, and online payment platforms.'
    },
    {
      id: 10,
      question: 'Do I get a refund if I need to cancel?',
      answer: 'Our cancellation policy allows full refunds if cancelled 14+ days before pickup, 50% refund for 7-14 days, and no refund for cancellations within 7 days of pickup date. Emergency situations are reviewed on a case-by-case basis.'
    },
    {
      id: 11,
      question: 'Do you accept credit card?',
      answer: 'Yes, we accept all major credit cards including Visa, Mastercard, and American Express. We also accept debit cards, bank transfers, and popular digital payment methods.'
    },
    {
      id: 12,
      question: 'I want to take the train between Kandy and Nuwara Eliya. Is this possible with my car?',
      answer: 'Yes, it\'s possible! We can arrange for your car to be transported separately while you enjoy the scenic train ride. This is a popular option among travelers. Additional transportation fees apply, and advance notice is required.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="w-full bg-white py-8 md:py-16 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h3 className="text-yellow-500 text-sm md:text-lg font-semibold mb-2 md:mb-3 uppercase tracking-wide">
            Need to Know
          </h3>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-2 md:space-y-3">
          {faqs.map((faq, index) => (
            <div 
              key={faq.id}
              className={`bg-gray-50 rounded-lg transition-all duration-300 border border-gray-200 ${
                openIndex === index ? 'shadow-sm border-yellow-400' : ''
              }`}
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-3 md:p-5 text-left hover:bg-gray-100 transition-colors duration-200 rounded-lg"
              >
                <span className="text-gray-900 font-medium text-sm md:text-base pr-3 md:pr-4">
                  {faq.question}
                </span>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <FiMinus className="text-blue-500 w-5 h-5 md:w-6 md:h-6" />
                  ) : (
                    <FiPlus className="text-blue-500 w-5 h-5 md:w-6 md:h-6" />
                  )}
                </div>
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-3 pb-3 md:px-5 md:pb-5 text-gray-700 text-xs md:text-sm leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-8 md:mt-12">
          <p className="text-gray-600 mb-3 md:mb-4 text-sm md:text-base">Still have questions?</p>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-6 md:px-8 py-2.5 md:py-3 rounded-lg text-sm md:text-base font-bold transition-all duration-200 shadow-md w-full md:w-auto">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
