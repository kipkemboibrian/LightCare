import React from 'react';
import { Users, Home, Wrench, Briefcase, Target, BarChart, MapPin, Calendar, ArrowRight, Heart } from 'lucide-react';

const CommunityProgram = () => {
  const initiatives = [
    {
      title: 'Infrastructure Development',
      description: 'Building schools, health centers, water systems, and community spaces.',
      icon: <Home className="h-8 w-8" />,
      stats: '500+ projects completed'
    },
    {
      title: 'Economic Empowerment',
      description: 'Microfinance, skills training, and entrepreneurship support.',
      icon: <Briefcase className="h-8 w-8" />,
      stats: '10,000+ jobs created'
    },
    {
      title: 'Women Empowerment',
      description: 'Programs focused on women\'s education, leadership, and economic opportunities.',
      icon: <Users className="h-8 w-8" />,
      stats: '25,000+ women empowered'
    },
    {
      title: 'Youth Development',
      description: 'Vocational training, education, and leadership programs for youth.',
      icon: <Heart className="h-8 w-8" />,
      stats: '50,000+ youth engaged'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-900/90 to-emerald-800/90 py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://i.postimg.cc/kXJhyrPN/bg2.jpg')` }}>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="lg:w-2/3 text-center lg:text-left">
              <div className="inline-flex p-4 bg-white/20 backdrop-blur-sm rounded-full mb-6">
                <Users className="h-12 w-12 text-white" />
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Community <span className="text-amber-300">Development</span>
              </h1>
              
              <p className="text-xl text-green-200 max-w-3xl leading-relaxed mb-8">
                Empowering communities to build sustainable futures through infrastructure, economic opportunities, and capacity building.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-300">
                  Support a Community
                </button>
                <button className="px-6 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors">
                  View Projects
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Approach</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  We believe in community-led development. Our programs are designed in partnership with local communities, ensuring they address real needs and create lasting change.
                </p>
                <div className="grid grid-cols-2 gap-6 mt-8">
                  <div className="bg-green-50 rounded-xl p-6">
                    <div className="text-2xl font-bold text-green-700 mb-2">500+</div>
                    <div className="text-gray-700 font-medium">Communities Transformed</div>
                  </div>
                  <div className="bg-green-50 rounded-xl p-6">
                    <div className="text-2xl font-bold text-green-700 mb-2">1M+</div>
                    <div className="text-gray-700 font-medium">Lives Impacted</div>
                  </div>
                </div>
              </div>
              
              {/* Initiatives Grid */}
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Initiatives</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {initiatives.map((initiative, index) => (
                  <div key={index} className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-300">
                    <div className="inline-flex p-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg text-white mb-4">
                      {initiative.icon}
                    </div>
                    
                    <h4 className="text-xl font-bold text-gray-900 mb-3">{initiative.title}</h4>
                    <p className="text-gray-600 mb-4">{initiative.description}</p>
                    
                    <div className="flex items-center space-x-2 text-green-600">
                      <Target className="h-4 w-4" />
                      <span className="text-sm font-medium">{initiative.stats}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h4 className="font-bold text-gray-900 mb-4">Program Highlights</h4>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <Calendar className="h-4 w-4 text-green-600" />
                    <span className="text-gray-700">Ongoing since 2010</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <MapPin className="h-4 w-4 text-green-600" />
                    <span className="text-gray-700">Active in 40 countries</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Users className="h-4 w-4 text-green-600" />
                    <span className="text-gray-700">100+ local partners</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-2xl shadow-xl p-6 text-white">
                <h4 className="font-bold mb-4">Make a Difference</h4>
                <p className="text-green-100 mb-6">
                  Support community-led development and create lasting change.
                </p>
                <button className="w-full py-3 bg-white text-green-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Donate Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CommunityProgram;