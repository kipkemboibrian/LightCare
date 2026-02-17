import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, MessageSquare, Users, Globe, Shield, CreditCard, Mail, Phone } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqCategories = [
    {
      id: 'general',
      name: 'General Questions',
      icon: <HelpCircle className="h-6 w-6" />,
      questions: [
        {
          question: 'What is LightsCare International?',
          answer: 'LightCare International is a global non-profit organization dedicated to sustainable development, community empowerment, and humanitarian aid. We work in over 50 countries to provide education, healthcare, clean water, and economic opportunities to underserved communities.'
        },
        {
          question: 'How can I get involved?',
          answer: 'You can get involved by volunteering, donating, fundraising, or partnering with us. We have opportunities for individuals, corporations, and institutions. Visit our "Get Involved" page to explore current opportunities.'
        },
        {
          question: 'Where does my donation go?',
          answer: '90% of every donation directly funds our programs and services. 7% covers administrative costs, and 3% goes toward fundraising efforts. We are committed to transparency and publish annual financial reports.'
        }
      ]
    },
    {
      id: 'programs',
      name: 'Programs & Impact',
      icon: <Globe className="h-6 w-6" />,
      questions: [
        {
          question: 'How do you measure impact?',
          answer: 'We use a comprehensive monitoring and evaluation framework that tracks both quantitative and qualitative metrics. We measure outcomes like school enrollment rates, health improvements, economic indicators, and conduct regular beneficiary surveys.'
        },
        {
          question: 'How long do programs last?',
          answer: 'Our programs vary in duration from short-term emergency responses (3-6 months) to long-term development projects (3-5 years). Sustainability is a key focus, and we work with communities to ensure lasting impact.'
        }
      ]
    },
    {
      id: 'donations',
      name: 'Donations & Support',
      icon: <CreditCard className="h-6 w-6" />,
      questions: [
        {
          question: 'Is my donation tax-deductible?',
          answer: 'Yes, LightCare International is a registered 501(c)(3) non-profit organization. All donations from U.S. taxpayers are tax-deductible to the extent allowed by law. You will receive a receipt for tax purposes.'
        },
        {
          question: 'Can I make recurring donations?',
          answer: 'Yes! Recurring donations help us plan better and sustain our programs. You can set up monthly, quarterly, or annual donations through our secure online portal.'
        }
      ]
    },
    {
      id: 'volunteer',
      name: 'Volunteering',
      icon: <Users className="h-6 w-6" />,
      questions: [
        {
          question: 'Do I need special skills to volunteer?',
          answer: 'We have opportunities for all skill levels. While some roles require specific expertise (medical, engineering), many opportunities are open to anyone willing to contribute their time and energy.'
        },
        {
          question: 'Can I volunteer remotely?',
          answer: 'Yes! We have numerous remote volunteering opportunities in areas like translation, graphic design, social media, research, and virtual tutoring.'
        }
      ]
    }
  ];

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900/90 to-blue-800/90 py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://i.postimg.cc/3Nm0qr4J/bg.jpg')` }}>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center p-4 bg-white/20 backdrop-blur-sm rounded-full mb-6">
              <HelpCircle className="h-12 w-12 text-white" />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Frequently Asked <span className="text-amber-300">Questions</span>
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Find quick answers to common questions about our work, donations, and how you can make a difference.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-12">
            <div className="relative">
              <HelpCircle className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for questions..."
                className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-lg"
              />
            </div>
          </div>

          {/* FAQ Categories */}
          <div className="space-y-8">
            {faqCategories.map((category, categoryIndex) => (
              <div key={category.id} className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-lg">
                      {category.icon}
                    </div>
                    <h2 className="text-2xl font-bold text-white">{category.name}</h2>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="space-y-4">
                    {category.questions.map((item, index) => {
                      const globalIndex = categoryIndex * 10 + index;
                      return (
                        <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
                          <button
                            onClick={() => toggleQuestion(globalIndex)}
                            className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-blue-50 transition-colors"
                          >
                            <span className="font-semibold text-gray-900">{item.question}</span>
                            {openIndex === globalIndex ? (
                              <ChevronUp className="h-5 w-5 text-blue-600" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-gray-400" />
                            )}
                          </button>
                          
                          {openIndex === globalIndex && (
                            <div className="px-6 py-4 bg-blue-50 border-t border-gray-200 animate-fade-in">
                              <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Section */}
          <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-xl overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2 p-8 text-white">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="p-3 bg-white/20 backdrop-blur-sm rounded-full">
                    <MessageSquare className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Still have questions?</h3>
                    <p className="text-blue-200">We're here to help!</p>
                  </div>
                </div>
                <p className="text-blue-200 mb-6">
                  Can't find what you're looking for? Our team is ready to assist you with any questions.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5" />
                    <span>support@lightcare.org</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5" />
                    <span>+1 (800) 123-4567</span>
                  </div>
                </div>
              </div>
              
              <div className="md:w-1/2 bg-white p-8">
                <h4 className="text-xl font-bold text-gray-900 mb-6">Contact Form</h4>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <textarea
                    placeholder="Your Question"
                    rows="3"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300">
                    Send Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;