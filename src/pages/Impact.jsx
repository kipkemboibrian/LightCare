import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Target, BarChart3, PieChart, LineChart, TrendingUp,
  Users, Heart, BookOpen, Droplets, Globe, Award,
  CheckCircle, ArrowRight, Sparkles, Star, Shield,
  Calendar, MapPin, Clock, Eye, Download, Share2,
  MessageCircle, Video, Image as ImageIcon, ExternalLink,
  Filter, Search, ChevronRight, ChevronLeft, Bookmark
} from 'lucide-react';

const Impact = () => {
  const [activeYear, setActiveYear] = useState('2024');
  const [activeRegion, setActiveRegion] = useState('all');

  const years = ['2024', '2023', '2022', '2021'];
  const regions = [
    { id: 'all', name: 'All Regions', color: 'text-blue-600' },
    { id: 'nairobi', name: 'Nairobi', color: 'text-green-600' },
    { id: 'kisumu', name: 'Kisumu', color: 'text-purple-600' },
    { id: 'mombasa', name: 'Mombasa', color: 'text-amber-600' },
    { id: 'eldoret', name: 'Eldoret', color: 'text-red-600' },
  ];

  const overallStats = {
    totalBeneficiaries: 5200,
    education: 2500,
    healthcare: 1800,
    environment: 900,
    volunteers: 235,
    successRate: 94,
    programs: 15,
    countries: 4,
  };

  const impactMetrics = [
    {
      category: 'Education',
      stats: {
        studentsSupported: 2500,
        schoolsEquipped: 15,
        scholarships: 150,
        literacyRate: 92,
      },
      icon: BookOpen,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      category: 'Healthcare',
      stats: {
        patientsServed: 18000,
        clinics: 8,
        vaccinations: 5000,
        healthRate: 88,
      },
      icon: Heart,
      color: 'text-red-600',
      bg: 'bg-red-50'
    },
    {
      category: 'Environment',
      stats: {
        treesPlanted: 50000,
        waterSystems: 25,
        wasteManaged: 120,
        sustainability: 95,
      },
      icon: Droplets,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      category: 'Community',
      stats: {
        businessesStarted: 120,
        trainingHours: 2500,
        womenEmpowered: 650,
        communityRate: 87,
      },
      icon: Users,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
  ];

  const successStories = [
    {
      title: 'Sarah\'s Journey to University',
      category: 'Education',
      description: 'From slum school to medical school, Sarah is now pursuing her dream of becoming a doctor.',
      impact: 'Full scholarship recipient',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop',
      year: '2024',
      region: 'nairobi',
    },
    {
      title: 'Clean Water for Nyakach',
      category: 'Environment',
      description: 'A complete water system serving 5 villages, reducing waterborne diseases by 80%.',
      impact: '200 families served',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop',
      year: '2023',
      region: 'kisumu',
    },
    {
      title: 'Women Entrepreneurship Program',
      category: 'Community',
      description: 'Micro-loans and training helped 30 women start sustainable businesses.',
      impact: '45 new jobs created',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop',
      year: '2024',
      region: 'eldoret',
    },
    {
      title: 'Mobile Health Clinic Success',
      category: 'Healthcare',
      description: 'Mobile clinic serving remote areas provided healthcare to 5000+ patients.',
      impact: 'Vaccinated 3000 children',
      image: 'https://images.unsplash.com/photo-1516549655669-df6654e435de?w=600&h=400&fit=crop',
      year: '2023',
      region: 'mombasa',
    },
  ];

  const financialImpact = {
    totalRaised: 850000,
    programSpending: 765000,
    adminCosts: 51000,
    fundraisingCosts: 34000,
    efficiency: 90,
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900/90 to-blue-800/90 py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=2000&q=80')` }}>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center space-x-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full">
                <Target className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-amber-500 to-orange-400 rounded-full">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full">
                <BarChart3 className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our <span className="text-amber-300">Impact</span>
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Measuring success through transformed lives, empowered communities, and sustainable change across East Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Overall Impact Stats */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Overall Impact (2024)</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transforming communities across 4 countries through 15 active programs
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 text-center border border-blue-100">
              <div className="text-4xl font-bold text-blue-700 mb-2">{overallStats.totalBeneficiaries.toLocaleString()}+</div>
              <div className="text-blue-600 font-medium">Lives Impacted</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 text-center border border-green-100">
              <div className="text-4xl font-bold text-green-700 mb-2">{overallStats.successRate}%</div>
              <div className="text-green-600 font-medium">Success Rate</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 text-center border border-purple-100">
              <div className="text-4xl font-bold text-purple-700 mb-2">{overallStats.volunteers}</div>
              <div className="text-purple-600 font-medium">Active Volunteers</div>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-white rounded-2xl p-6 text-center border border-amber-100">
              <div className="text-4xl font-bold text-amber-700 mb-2">{overallStats.countries}</div>
              <div className="text-amber-600 font-medium">Countries</div>
            </div>
          </div>

          {/* Year Filter */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-xl p-2 shadow-sm border border-gray-200 inline-flex">
              {years.map((year) => (
                <button
                  key={year}
                  onClick={() => setActiveYear(year)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    activeYear === year
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                      : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          {/* Region Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {regions.map((region) => (
              <button
                key={region.id}
                onClick={() => setActiveRegion(region.id)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeRegion === region.id
                    ? `${region.color.replace('text', 'bg')} text-white`
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {region.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Impact by Category */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Impact by Category</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Detailed breakdown of our impact across different program areas
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactMetrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300">
                  <div className="p-6">
                    <div className={`inline-flex p-4 rounded-xl ${metric.bg} ${metric.color} mb-4`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{metric.category}</h3>
                    
                    <div className="space-y-3">
                      {Object.entries(metric.stats).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                          </span>
                          <span className="font-semibold text-gray-900">
                            {typeof value === 'number' && value > 1000 
                              ? value.toLocaleString() 
                              : value}
                            {key.includes('Rate') ? '%' : ''}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories of transformation from communities we serve
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {successStories
              .filter(story => 
                (activeRegion === 'all' || story.region === activeRegion) &&
                (activeYear === 'all' || story.year === activeYear)
              )
              .map((story, index) => (
                <div key={index} className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className="md:flex">
                    <div className="md:w-2/5">
                      <img
                        src={story.image}
                        alt={story.title}
                        className="w-full h-48 md:h-full object-cover"
                      />
                    </div>
                    <div className="md:w-3/5 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          story.category === 'Education' ? 'bg-blue-100 text-blue-600' :
                          story.category === 'Healthcare' ? 'bg-red-100 text-red-600' :
                          story.category === 'Environment' ? 'bg-green-100 text-green-600' :
                          'bg-purple-100 text-purple-600'
                        }`}>
                          {story.category}
                        </span>
                        <span className="text-sm text-gray-500">{story.year}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                        {story.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4">{story.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium text-blue-600">{story.impact}</div>
                        <Link
                          to="/stories"
                          className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center"
                        >
                          Read Full Story
                          <ArrowRight className="h-4 w-4 ml-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Financial Transparency */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Financial Transparency</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              90% of every dollar goes directly to programs
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Fund Allocation</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Program Spending', value: financialImpact.programSpending, percentage: 90, color: 'bg-green-500' },
                    { label: 'Administrative Costs', value: financialImpact.adminCosts, percentage: 6, color: 'bg-blue-500' },
                    { label: 'Fundraising Costs', value: financialImpact.fundraisingCosts, percentage: 4, color: 'bg-amber-500' },
                  ].map((item, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-gray-900">{item.label}</span>
                        <span className="text-gray-600">${item.value.toLocaleString()}</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${item.color} rounded-full transition-all duration-500`}
                          style={{ width: `${item.percentage}%` }}
                        ></div>
                      </div>
                      <div className="text-right text-sm text-gray-600 mt-1">{item.percentage}%</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Financial Highlights</h3>
                <div className="space-y-4">
                  <div className="flex justify-between p-4 bg-green-50 rounded-xl">
                    <div>
                      <div className="font-semibold text-green-900">Total Raised</div>
                      <div className="text-sm text-green-600">Annual fundraising</div>
                    </div>
                    <div className="text-2xl font-bold text-green-700">
                      ${(financialImpact.totalRaised / 1000).toFixed(0)}K
                    </div>
                  </div>
                  <div className="flex justify-between p-4 bg-blue-50 rounded-xl">
                    <div>
                      <div className="font-semibold text-blue-900">Efficiency Rating</div>
                      <div className="text-sm text-blue-600">Program spending ratio</div>
                    </div>
                    <div className="text-2xl font-bold text-blue-700">
                      {financialImpact.efficiency}%
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <a 
                    href="#" 
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Annual Report (PDF)
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Be Part of Our Impact
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join us in creating more success stories and expanding our impact across East Africa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/donate"
              className="px-8 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              <Heart className="h-5 w-5 mr-2" />
              Support Our Impact
            </Link>
            <Link
              to="/programs"
              className="px-8 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
            >
              See Our Programs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;