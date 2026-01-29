import React from 'react';
import { GraduationCap, BookOpen, Users, Target, BarChart, MapPin, Calendar, ArrowRight, Award, Home } from 'lucide-react';

const EducationProgram = () => {
  const focusAreas = [
    {
      title: 'Primary Education',
      description: 'Building schools, training teachers, and providing learning materials for primary education.',
      icon: <BookOpen className="h-8 w-8" />,
      stats: '500+ schools built'
    },
    {
      title: 'Girls Education',
      description: 'Scholarships and support programs to ensure girls have equal access to education.',
      icon: <Users className="h-8 w-8" />,
      stats: '25,000+ girls supported'
    },
    {
      title: 'Teacher Training',
      description: 'Professional development programs to improve teaching quality and student outcomes.',
      icon: <GraduationCap className="h-8 w-8" />,
      stats: '10,000+ teachers trained'
    },
    {
      title: 'Vocational Training',
      description: 'Skills development programs for youth and adults to improve employability.',
      icon: <Award className="h-8 w-8" />,
      stats: '50,000+ youth trained'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900/90 to-blue-800/90 py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://i.postimg.cc/fbY4k69p/bg9.jpg')` }}>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="lg:w-2/3 text-center lg:text-left">
              <div className="inline-flex p-4 bg-white/20 backdrop-blur-sm rounded-full mb-6">
                <GraduationCap className="h-12 w-12 text-white" />
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Education <span className="text-amber-300">Program</span>
              </h1>
              
              <p className="text-xl text-blue-200 max-w-3xl leading-relaxed mb-8">
                Transforming lives through quality education, empowering individuals and communities to break the cycle of poverty.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-300">
                  Support Education
                </button>
                <button className="px-6 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors">
                  Sponsor a Student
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
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  To ensure every child, regardless of their background or circumstances, has access to quality education that empowers them to reach their full potential and contribute to their communities.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-xl p-4">
                    <div className="text-xl font-bold text-blue-700 mb-2">50,000+</div>
                    <div className="text-gray-700">Students Reached</div>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4">
                    <div className="text-xl font-bold text-blue-700 mb-2">95%</div>
                    <div className="text-gray-700">Retention Rate</div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Focus Areas</h3>
                <div className="space-y-4">
                  {focusAreas.slice(0, 2).map((area, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-blue-50 rounded-xl">
                      <div className="p-2 bg-blue-600 text-white rounded-lg">
                        {area.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{area.title}</h4>
                        <p className="text-gray-600 text-sm mt-1">{area.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Full Focus Areas */}
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Focus Areas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {focusAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-300">
                <div className="inline-flex p-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg text-white mb-4">
                  {area.icon}
                </div>
                
                <h4 className="text-xl font-bold text-gray-900 mb-3">{area.title}</h4>
                <p className="text-gray-600 mb-4">{area.description}</p>
                
                <div className="flex items-center space-x-2 text-blue-600">
                  <Target className="h-4 w-4" />
                  <span className="text-sm font-medium">{area.stats}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default EducationProgram;