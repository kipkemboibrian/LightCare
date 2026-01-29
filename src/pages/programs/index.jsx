import React from 'react';
import { Heart, GraduationCap, HeartPulse, Users, Globe, ArrowRight, Target, BarChart, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Programs = () => {
  const programs = [
    {
      id: 'education',
      title: 'Education Program',
      description: 'Providing quality education and learning opportunities for underserved communities worldwide.',
      icon: <GraduationCap className="h-12 w-12" />,
      color: 'from-blue-600 to-blue-700',
      stats: '50,000+ students reached',
      link: '/programs/education'
    },
    {
      id: 'health',
      title: 'Health & Wellness',
      description: 'Improving access to healthcare services, disease prevention, and health education.',
      icon: <HeartPulse className="h-12 w-12" />,
      color: 'from-red-600 to-red-700',
      stats: '200+ health facilities supported',
      link: '/programs/health'
    },
    {
      id: 'community',
      title: 'Community Development',
      description: 'Empowering communities through infrastructure, economic opportunities, and social services.',
      icon: <Users className="h-12 w-12" />,
      color: 'from-green-600 to-green-700',
      stats: '500+ communities transformed',
      link: '/programs/community'
    },
    {
      id: 'sustainability',
      title: 'Environmental Sustainability',
      description: 'Promoting sustainable practices, conservation, and climate change adaptation.',
      icon: <Globe className="h-12 w-12" />,
      color: 'from-emerald-600 to-emerald-700',
      stats: '1M+ trees planted',
      link: '/programs/sustainability'
    },
    {
      id: 'children',
      title: 'Children\'s Welfare',
      description: 'Protecting and nurturing children through education, nutrition, and child protection programs.',
      icon: <Heart className="h-12 w-12" />,
      color: 'from-purple-600 to-purple-700',
      stats: '100,000+ children supported',
      link: '/programs/children'
    }
  ];

  const impactStats = [
    { value: '75+', label: 'Countries', icon: <Globe className="h-8 w-8" /> },
    { value: '1M+', label: 'People Impacted', icon: <Users className="h-8 w-8" /> },
    { value: '500+', label: 'Projects Completed', icon: <Target className="h-8 w-8" /> },
    { value: '95%', label: 'Program Efficiency', icon: <BarChart className="h-8 w-8" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900/90 to-blue-800/90 py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://i.postimg.cc/3Nm0qr4J/bg.jpg')` }}>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center space-x-3 mb-6">
              {programs.slice(0, 4).map((program, index) => (
                <div key={index} className="p-3 bg-white/20 backdrop-blur-sm rounded-full">
                  {program.icon}
                </div>
              ))}
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our <span className="text-amber-300">Programs</span>
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Transforming lives through comprehensive, sustainable development programs that address the root causes of poverty and inequality.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-full mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <Link
                key={program.id}
                to={program.link}
                className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className={`h-2 bg-gradient-to-r ${program.color}`}></div>
                <div className="p-8">
                  <div className={`inline-flex p-4 bg-gradient-to-r ${program.color} rounded-xl text-white mb-6`}>
                    {program.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{program.title}</h3>
                  <p className="text-gray-600 mb-6">{program.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-gray-700">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm font-medium">{program.stats}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-blue-600 group-hover:text-blue-700">
                      <span className="font-semibold">Learn More</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Approach</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Community-Led',
                  description: 'We work with local communities to identify needs and co-create solutions that are culturally appropriate and sustainable.',
                  icon: <Users className="h-8 w-8" />
                },
                {
                  title: 'Evidence-Based',
                  description: 'Our programs are designed based on research and data, with continuous monitoring and evaluation for maximum impact.',
                  icon: <BarChart className="h-8 w-8" />
                },
                {
                  title: 'Sustainable',
                  description: 'We focus on creating lasting change by building local capacity and ensuring long-term viability of our interventions.',
                  icon: <Globe className="h-8 w-8" />
                }
              ].map((approach, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex p-4 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full text-white mb-6">
                    {approach.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{approach.title}</h3>
                  <p className="text-gray-600">{approach.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Partner With Us</h2>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
            Join us in creating lasting change. Whether through donations, volunteering, or partnerships, your support makes our work possible.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/donate"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 hover:scale-105"
            >
              Donate Now
            </Link>
            <Link
              to="/volunteer"
              className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-300"
            >
              Volunteer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;