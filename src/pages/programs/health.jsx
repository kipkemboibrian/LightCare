import React from 'react';
import { HeartPulse, Stethoscope, Droplets, Shield, Target, BarChart, MapPin, Calendar, ArrowRight } from 'lucide-react';

const HealthProgram = () => {
  const services = [
    {
      title: 'Primary Healthcare',
      description: 'Basic healthcare services including consultations, immunizations, and treatment.',
      icon: <Stethoscope className="h-8 w-8" />,
      stats: '200+ clinics established'
    },
    {
      title: 'Maternal & Child Health',
      description: 'Prenatal care, safe delivery services, and child wellness programs.',
      icon: <HeartPulse className="h-8 w-8" />,
      stats: '50,000+ mothers served'
    },
    {
      title: 'Disease Prevention',
      description: 'Vaccination campaigns, health education, and disease control programs.',
      icon: <Shield className="h-8 w-8" />,
      stats: '1M+ vaccines administered'
    },
    {
      title: 'Water & Sanitation',
      description: 'Clean water access, sanitation facilities, and hygiene education.',
      icon: <Droplets className="h-8 w-8" />,
      stats: '500+ water systems built'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-red-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-900/90 to-red-800/90 py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://i.postimg.cc/kXJhyrPN/bg2.jpg')` }}>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="lg:w-2/3 text-center lg:text-left">
              <div className="inline-flex p-4 bg-white/20 backdrop-blur-sm rounded-full mb-6">
                <HeartPulse className="h-12 w-12 text-white" />
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Health & <span className="text-amber-300">Wellness</span>
              </h1>
              
              <p className="text-xl text-red-200 max-w-3xl leading-relaxed mb-8">
                Improving access to quality healthcare services and promoting wellness in underserved communities worldwide.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-300">
                  Support Health Programs
                </button>
                <button className="px-6 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors">
                  Join Medical Mission
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Health Mission</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  We work to ensure everyone has access to quality healthcare, regardless of their location or economic status. Our comprehensive health programs address both immediate needs and long-term wellness.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-red-50 rounded-xl p-4">
                    <div className="text-xl font-bold text-red-700 mb-2">1M+</div>
                    <div className="text-gray-700">Patients Treated</div>
                  </div>
                  <div className="bg-red-50 rounded-xl p-4">
                    <div className="text-xl font-bold text-red-700 mb-2">95%</div>
                    <div className="text-gray-700">Child Vaccination Rate</div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Health Services</h3>
                <div className="space-y-4">
                  {services.slice(0, 2).map((service, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-red-50 rounded-xl">
                      <div className="p-2 bg-red-600 text-white rounded-lg">
                        {service.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{service.title}</h4>
                        <p className="text-gray-600 text-sm mt-1">{service.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Services Grid */}
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Health Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-300">
                <div className="inline-flex p-3 bg-gradient-to-r from-red-600 to-pink-600 rounded-lg text-white mb-4">
                  {service.icon}
                </div>
                
                <h4 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h4>
                <p className="text-gray-600 mb-4">{service.description}</p>
                
                <div className="flex items-center space-x-2 text-red-600">
                  <Target className="h-4 w-4" />
                  <span className="text-sm font-medium">{service.stats}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HealthProgram;