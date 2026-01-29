import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, Users, Target, Award, Globe, Shield,
  Sparkles, TrendingUp, Star, CheckCircle, ArrowRight,
  Calendar, MapPin, Clock, BookOpen, Zap,
  BarChart3, PieChart, Users as TeamIcon,
  Target as GoalIcon, Award as Trophy
} from 'lucide-react';

const About = () => {
  const stats = [
    { value: '2015', label: 'Founded', icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50' },
    { value: '5,000+', label: 'Lives Impacted', icon: Users, color: 'text-green-600', bg: 'bg-green-50' },
    { value: '15', label: 'Active Programs', icon: Target, color: 'text-purple-600', bg: 'bg-purple-50' },
    { value: '200+', label: 'Volunteers', icon: TeamIcon, color: 'text-amber-600', bg: 'bg-amber-50' },
    { value: '98%', label: 'Success Rate', icon: Trophy, color: 'text-red-600', bg: 'bg-red-50' },
    { value: '4', label: 'Countries', icon: Globe, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  const values = [
    {
      title: 'Compassion',
      description: 'We lead with empathy and genuine care for every individual we serve.',
      icon: Heart,
      color: 'text-red-600',
      bg: 'bg-red-50'
    },
    {
      title: 'Integrity',
      description: 'We maintain transparency and accountability in all our actions.',
      icon: Shield,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      title: 'Innovation',
      description: 'We embrace creative solutions to address complex challenges.',
      icon: Zap,
      color: 'text-amber-600',
      bg: 'bg-amber-50'
    },
    {
      title: 'Collaboration',
      description: 'We believe in the power of partnership and community.',
      icon: Users,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      title: 'Sustainability',
      description: 'We build programs that create lasting, positive change.',
      icon: TrendingUp,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50'
    },
    {
      title: 'Excellence',
      description: 'We strive for the highest standards in everything we do.',
      icon: Star,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
  ];

  const timeline = [
    { year: '2015', event: 'LightCare Foundation founded in Nairobi', description: 'Started with a single education program' },
    { year: '2017', event: 'Expanded to healthcare initiatives', description: 'Launched mobile clinic program' },
    { year: '2019', event: 'Regional expansion', description: 'Started operations in Uganda and Tanzania' },
    { year: '2021', event: 'Digital transformation', description: 'Implemented online donation and volunteer systems' },
    { year: '2023', event: 'Award recognition', description: 'Received "Best Community NGO" award' },
    { year: '2024', event: 'Current operations', description: '15 active programs across 4 countries' },
  ];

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
                <Heart className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-amber-500 to-orange-400 rounded-full">
                <Star className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full">
                <Target className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              About <span className="text-amber-300">LightCare</span>
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              We are a non-profit organization dedicated to creating lasting positive change through sustainable community development initiatives across East Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className={`inline-flex p-4 rounded-2xl ${stat.bg} ${stat.color} mb-4`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center mb-6">
                <Target className="h-8 w-8 text-blue-600 mr-4" />
                <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-700 mb-6">
                To empower underserved communities through sustainable development, education, healthcare, and economic opportunities, creating lasting positive change and enabling people to reach their full potential.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Provide access to quality education for all children</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Ensure healthcare access for vulnerable communities</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Promote sustainable environmental practices</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center mb-6">
                <Sparkles className="h-8 w-8 text-amber-600 mr-4" />
                <h2 className="text-3xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-lg text-gray-700 mb-6">
                A world where every individual has equal opportunities to thrive, communities are self-sustaining, and positive change is created through compassion, innovation, and collaboration.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Star className="h-5 w-5 text-amber-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Self-sufficient communities across East Africa</span>
                </div>
                <div className="flex items-start">
                  <Star className="h-5 w-5 text-amber-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Zero barriers to education and healthcare</span>
                </div>
                <div className="flex items-start">
                  <Star className="h-5 w-5 text-amber-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span>Environmental sustainability in all communities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do at LightCare Foundation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="group bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className={`inline-flex p-4 rounded-xl ${value.bg} ${value.color} mb-4`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to making a significant impact across East Africa
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-400 to-amber-400"></div>
            
            {/* Timeline items */}
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-600 to-amber-500 rounded-full border-4 border-white shadow-lg"></div>
                  
                  {/* Content */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
                    <div className="bg-white rounded-2xl shadow-xl p-6">
                      <div className="text-sm font-bold text-blue-600 mb-2">{item.year}</div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{item.event}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team Preview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Leadership</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dedicated professionals driving our mission forward
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              { name: 'John Mwangi', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
              { name: 'Sarah Johnson', role: 'Program Director', image: 'https://images.unsplash.com/photo-1494790108755-2616b786d4d3?w=400&h=400&fit=crop' },
              { name: 'David Chen', role: 'Operations Lead', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop' },
              { name: 'Amina Hassan', role: 'Community Relations', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop' },
            ].map((member, index) => (
              <div key={index} className="group text-center">
                <div className="relative mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-amber-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </div>
                <h3 className="font-bold text-gray-900">{member.name}</h3>
                <p className="text-sm text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Link
              to="/team"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
            >
              Meet Full Team
              <ArrowRight className="h-5 w-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Join Us in Making a Difference
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Together, we can create lasting change and transform communities across East Africa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/donate"
              className="px-8 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              <Heart className="h-5 w-5 mr-2" />
              Support Our Mission
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;