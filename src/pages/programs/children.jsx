import React from 'react';
import { Heart, GraduationCap, Droplets, Shield, Users, Target, BarChart, MapPin, Calendar, ArrowRight, BookOpen, Home } from 'lucide-react';

const ChildrenProgram = () => {
  const programAreas = [
    {
      title: 'Education Access',
      description: 'Providing quality education through school construction, teacher training, and scholarship programs.',
      icon: <GraduationCap className="h-8 w-8" />,
      stats: '25,000 children enrolled'
    },
    {
      title: 'Nutrition & Health',
      description: 'School feeding programs and healthcare services to ensure children grow up healthy.',
      icon: <Droplets className="h-8 w-8" />,
      stats: '50,000 meals served monthly'
    },
    {
      title: 'Child Protection',
      description: 'Creating safe environments and protecting children from exploitation and abuse.',
      icon: <Shield className="h-8 w-8" />,
      stats: '500+ child protection cases resolved'
    },
    {
      title: 'Family Support',
      description: 'Empowering families through economic opportunities and parenting support.',
      icon: <Home className="h-8 w-8" />,
      stats: '10,000 families supported'
    }
  ];

  const impactStats = [
    { value: '100,000+', label: 'Children Reached' },
    { value: '250+', label: 'Schools Built/Renovated' },
    { value: '95%', label: 'School Retention Rate' },
    { value: '50%', label: 'Reduction in Child Labor' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-purple-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-900/90 to-purple-800/90 py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://i.postimg.cc/fbY4k69p/bg9.jpg')` }}>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="lg:w-2/3 text-center lg:text-left">
              <div className="inline-flex p-4 bg-white/20 backdrop-blur-sm rounded-full mb-6">
                <Heart className="h-12 w-12 text-white" />
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Children's <span className="text-amber-300">Welfare</span>
              </h1>
              
              <p className="text-xl text-purple-200 max-w-3xl leading-relaxed mb-8">
                Nurturing the potential of every child through comprehensive programs in education, health, nutrition, and protection.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-300">
                  Sponsor a Child
                </button>
                <button className="px-6 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">About This Program</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Our Children's Welfare Program focuses on creating safe, nurturing environments where children can thrive. We address the holistic needs of children through education, healthcare, nutrition, and protection services.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We work in partnership with local communities, governments, and other organizations to create sustainable solutions that protect children's rights and enable them to reach their full potential.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Impact Statistics</h3>
                <div className="grid grid-cols-2 gap-6">
                  {impactStats.map((stat, index) => (
                    <div key={index} className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 text-center">
                      <div className="text-2xl font-bold text-purple-700 mb-2">{stat.value}</div>
                      <div className="text-gray-700 font-medium">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Areas */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Program Areas</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-300">
                <div className="inline-flex p-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white mb-4">
                  {area.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{area.title}</h3>
                <p className="text-gray-600 mb-4">{area.description}</p>
                
                <div className="flex items-center space-x-2 text-purple-600">
                  <Target className="h-4 w-4" />
                  <span className="text-sm font-medium">{area.stats}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="md:flex">
              <div className="md:w-2/5 bg-gradient-to-br from-purple-600 to-pink-600 p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Success Story</h3>
                <p className="text-purple-200 mb-6">
                  Meet Amina, a 12-year-old girl who was able to attend school for the first time through our scholarship program.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5" />
                    <span>Now in 5th grade</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <BookOpen className="h-5 w-5" />
                    <span>Aspiring to be a doctor</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5" />
                    <span>Supported since 2020</span>
                  </div>
                </div>
              </div>
              
              <div className="md:w-3/5 p-8">
                <h4 className="text-xl font-bold text-gray-900 mb-6">Transforming Lives</h4>
                <p className="text-gray-700 mb-6">
                  "Before LightCare came to our village, I spent my days helping my mother with household chores. I never thought I could go to school. Now, I'm learning to read and write, and I dream of becoming a doctor to help others in my community."
                </p>
                <p className="text-gray-600 italic">- Amina, age 12</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Help a Child Thrive</h2>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
            Your support can provide education, nutrition, healthcare, and protection to children in need.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="text-3xl font-bold text-purple-600 mb-4">$30</div>
              <h4 className="font-bold text-gray-900 mb-3">Monthly</h4>
              <p className="text-gray-600 mb-6">Provides school supplies for one child</p>
              <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-colors">
                Sponsor Now
              </button>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-purple-600">
              <div className="text-3xl font-bold text-purple-600 mb-4">$75</div>
              <h4 className="font-bold text-gray-900 mb-3">Monthly</h4>
              <p className="text-gray-600 mb-6">Covers healthcare and nutrition for a child</p>
              <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-colors">
                Sponsor Now
              </button>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="text-3xl font-bold text-purple-600 mb-4">$150</div>
              <h4 className="font-bold text-gray-900 mb-3">Monthly</h4>
              <p className="text-gray-600 mb-6">Supports comprehensive education and care</p>
              <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-colors">
                Sponsor Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChildrenProgram;