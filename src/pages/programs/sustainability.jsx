import React from 'react';
import { Globe, Leaf, TreePine, Droplets, Target, BarChart, MapPin, Calendar, ArrowRight } from 'lucide-react';

const SustainabilityProgram = () => {
  const initiatives = [
    {
      title: 'Reforestation',
      description: 'Large-scale tree planting and forest conservation programs.',
      icon: <TreePine className="h-8 w-8" />,
      stats: '1M+ trees planted'
    },
    {
      title: 'Clean Energy',
      description: 'Solar power installations and clean cooking solutions.',
      icon: <Leaf className="h-8 w-8" />,
      stats: '50,000+ solar systems'
    },
    {
      title: 'Water Conservation',
      description: 'Rainwater harvesting and efficient irrigation systems.',
      icon: <Droplets className="h-8 w-8" />,
      stats: '500+ water projects'
    },
    {
      title: 'Climate Education',
      description: 'Community education on climate change and sustainable practices.',
      icon: <Globe className="h-8 w-8" />,
      stats: '100,000+ people trained'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-emerald-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-900/90 to-emerald-800/90 py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://i.postimg.cc/mDkj4F8t/sustainability.jpg')` }}>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="lg:w-2/3 text-center lg:text-left">
              <div className="inline-flex p-4 bg-white/20 backdrop-blur-sm rounded-full mb-6">
                <Globe className="h-12 w-12 text-white" />
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Environmental <span className="text-amber-300">Sustainability</span>
              </h1>
              
              <p className="text-xl text-emerald-200 max-w-3xl leading-relaxed mb-8">
                Protecting our planet through sustainable practices, conservation, and climate change adaptation.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-300">
                  Support Sustainability
                </button>
                <button className="px-6 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors">
                  Plant a Tree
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
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Environmental Mission</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  We work to protect our planet through sustainable development, conservation, and climate action. Our programs help communities adapt to climate change while preserving natural resources for future generations.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-emerald-50 rounded-xl p-4">
                    <div className="text-xl font-bold text-emerald-700 mb-2">1M+</div>
                    <div className="text-gray-700">Trees Planted</div>
                  </div>
                  <div className="bg-emerald-50 rounded-xl p-4">
                    <div className="text-xl font-bold text-emerald-700 mb-2">50K</div>
                    <div className="text-gray-700">Tonnes CO2 Reduced</div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Key Initiatives</h3>
                <div className="space-y-4">
                  {initiatives.slice(0, 2).map((initiative, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-emerald-50 rounded-xl">
                      <div className="p-2 bg-emerald-600 text-white rounded-lg">
                        {initiative.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{initiative.title}</h4>
                        <p className="text-gray-600 text-sm mt-1">{initiative.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Initiatives Grid */}
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Sustainability Initiatives</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {initiatives.map((initiative, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-300">
                <div className="inline-flex p-3 bg-gradient-to-r from-emerald-600 to-green-600 rounded-lg text-white mb-4">
                  {initiative.icon}
                </div>
                
                <h4 className="text-xl font-bold text-gray-900 mb-3">{initiative.title}</h4>
                <p className="text-gray-600 mb-4">{initiative.description}</p>
                
                <div className="flex items-center space-x-2 text-emerald-600">
                  <Target className="h-4 w-4" />
                  <span className="text-sm font-medium">{initiative.stats}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SustainabilityProgram;