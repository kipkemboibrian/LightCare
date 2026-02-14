import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, Mail, Linkedin, Twitter, 
  Heart, Award, ChevronLeft, MapPin, 
  Briefcase, ArrowRight, Sparkles, 
  Target, Shield, Zap, Globe, Star, Crown
} from 'lucide-react';

const Team = () => {
  const [activeDepartment, setActiveDepartment] = useState('all');
  const [selectedMember, setSelectedMember] = useState(null);

  const departments = [
    { id: 'all', name: 'All Team' },
    { id: 'leadership', name: 'Leadership' },
    { id: 'programs', name: 'Programs' },
    { id: 'operations', name: 'Operations' },
  ];

  const teamMembers = [
    {
      id: 1,
      name: 'Brian Kipkemboi',
      role: 'CEO & Founder',
      bio: 'Visionary leader dedicated to transforming communities through sustainable development and innovation',
      image: 'https://i.postimg.cc/3wRJx5sr/IMG-20260214-WA0009-(1)-(1).jpg',
      department: 'leadership',
      location: 'Eldoret, Kenya',
      isFounder: true,
      social: {
        linkedin: '#',
        twitter: '#',
      }
    },
    {
      id: 2,
      name: 'Caren Yego',
      role: 'Secretary General',
      bio: 'Leading organizational strategy and global partnerships with 15+ years of experience',
      image: 'https://i.postimg.cc/WzGzBmZ2/IMG-20260214-WA0004.jpg',
      department: 'leadership',
      location: 'Eldoret, Kenya',
      social: {
        linkedin: '#',
        twitter: '#',
      }
    },
    {
      id: 3,
      name: 'Sharon Chebet',
      role: 'Welfare Lead',
      bio: 'Dedicated to community wellbeing and member support with expertise in social development',
      image: 'https://i.postimg.cc/K8HGspWB/IMG-20260214-WA0003-(2)-(1).jpg',
      department: 'leadership',
      location: 'Nairobi, Kenya',
      social: {
        linkedin: '#',
        twitter: '#',
      }
    },
    {
      id: 4,
      name: 'Frank Kiprop',
      role: 'Group Moderator',
      bio: 'Facilitating meaningful discussions and community engagement across all platforms',
      image: 'https://i.postimg.cc/R0pgtKq2/IMG-20260214-WA0008-(1)-(1).jpg',
      department: 'programs',
      location: 'Nairobi, Kenya',
      social: {
        linkedin: '#',
        twitter: '#',
      }
    },
    {
      id: 5,
      name: 'Lameck Kiplagat',
      role: 'Chairman',
      bio: 'Guiding the foundation\'s vision and strategic direction with passion and integrity',
      image: 'https://i.postimg.cc/xjvKDLnT/IMG-20260214-WA0007.jpg',
      department: 'leadership',
      location: 'Eldoret, Kenya',
      social: {
        linkedin: '#',
        twitter: '#',
      }
    },
    {
      id: 6,
      name: 'Brian Kipkoech',
      role: 'Chief Advisor',
      bio: 'Providing strategic guidance and expertise in organizational development',
      image: 'https://i.postimg.cc/HnNJ4Wby/IMG-20260214-WA0006-(1).jpg',
      department: 'leadership',
      location: 'Eldoret, Kenya',
      social: {
        linkedin: '#',
        twitter: '#',
      }
    },
    {
      id: 7,
      name: 'Zack Kemboi',
      role: 'Social Media Manager',
      bio: 'Building online community and digital presence through creative engagement',
      image: 'https://i.postimg.cc/5yghZjs6/IMG-20260214-WA0005-(1)-(1).jpg',
      department: 'operations',
      location: 'Eldoret, Kenya',
      social: {
        linkedin: '#',
        twitter: '#',
      }
    },
    {
      id: 8,
      name: 'Emmanuel Rongoei',
      role: 'Finance Manager',
      bio: 'Ensuring financial integrity and sustainability through strategic planning',
      image: 'https://i.postimg.cc/vH9qg4rH/IMG-20260214-WA0011.jpg',
      department: 'operations',
      location: 'Eldoret, Kenya',
      social: {
        linkedin: '#',
        twitter: '#',
      }
    },
    {
      id: 9,
      name: 'Lizy Jemutai',
      role: 'Organizing Secretary',
      bio: 'Coordinating events and organizational activities with precision and care',
      image: 'https://i.postimg.cc/63MsPyj6/trashed-1773689784-IMG-20260214-WA0012-(1)-(1)-(1).jpg',
      department: 'operations',
      location: 'Eldoret, Kenya',
      social: {
        linkedin: '#',
        twitter: '#',
      }
    },
    {
      id: 10,
      name: 'Risper Jepleting',
      role: 'Vice Chair',
      bio: 'Supporting leadership and driving community initiatives with dedication',
      image: 'https://i.postimg.cc/pr1Hmpz7/IMG-20260214-WA0023.jpg',
      department: 'leadership',
      location: 'Eldoret, Kenya',
      social: {
        linkedin: '#',
        twitter: '#',
      }
    },
  ];

  const filteredMembers = activeDepartment === 'all' 
    ? teamMembers 
    : teamMembers.filter(member => member.department === activeDepartment);

  const openMemberModal = (member) => {
    setSelectedMember(member);
  };

  const closeMemberModal = () => {
    setSelectedMember(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-blue-800 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3')` }}>
        </div>
        
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center space-x-3 mb-6">
              <div className="p-4 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl shadow-lg transform hover:scale-110 transition-transform">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div className="p-4 bg-gradient-to-r from-amber-500 to-orange-400 rounded-2xl shadow-lg transform hover:scale-110 transition-transform">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <div className="p-4 bg-gradient-to-r from-green-500 to-emerald-400 rounded-2xl shadow-lg transform hover:scale-110 transition-transform">
                <Target className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Meet Our{' '}
              <span className="text-amber-300 relative">
                Team
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-amber-300 to-orange-300 rounded-full"></div>
              </span>
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Passionate professionals dedicated to illuminating lives and creating lasting positive change around the world.
            </p>
          </div>
        </div>
      </section>

      {/* Department Filter */}
      <section className="py-12 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Departments</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet the experts behind each of our core initiatives
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {departments.map((dept) => (
              <button
                key={dept.id}
                onClick={() => setActiveDepartment(dept.id)}
                className={`px-8 py-4 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 ${
                  activeDepartment === dept.id
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {dept.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMembers.map((member, index) => (
              <div 
                key={member.id} 
                className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  
                  {/* Founder Badge */}
                  {member.isFounder && (
                    <div className="absolute top-4 left-4">
                      <div className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 rounded-full shadow-lg">
                        <Crown className="h-4 w-4 text-white" />
                        <span className="text-white text-sm font-medium">Founder & CEO</span>
                      </div>
                    </div>
                  )}
                  
                  {/* Department Badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`px-4 py-2 rounded-full text-xs font-medium text-white shadow-lg ${
                      member.department === 'leadership' ? 'bg-blue-600' :
                      member.department === 'programs' ? 'bg-green-600' :
                      'bg-purple-600'
                    }`}>
                      {member.department === 'leadership' ? 'Leadership' :
                       member.department === 'programs' ? 'Programs' : 'Operations'}
                    </span>
                  </div>
                  
                  {/* Name Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                    <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-blue-200 text-lg">{member.role}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 mb-6 text-lg leading-relaxed">{member.bio}</p>
                  
                  <div className="flex items-center text-gray-500 mb-6">
                    <MapPin className="h-5 w-5 mr-2 text-blue-500" />
                    <span>{member.location}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-3">
                      <a 
                        href={member.social.linkedin}
                        className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-all duration-300 hover:scale-110"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Linkedin className="h-5 w-5" />
                      </a>
                      <a 
                        href={member.social.twitter}
                        className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-all duration-300 hover:scale-110"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Twitter className="h-5 w-5" />
                      </a>
                    </div>
                    
                    <button
                      onClick={() => openMemberModal(member)}
                      className="group/btn relative px-6 py-3 rounded-xl overflow-hidden"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 transition-transform duration-300 group-hover/btn:scale-105"></span>
                      <span className="relative z-10 text-white font-medium flex items-center">
                        View Profile
                        <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Philosophy */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex p-5 bg-gradient-to-r from-blue-500 to-amber-400 rounded-2xl mb-6 shadow-lg transform hover:scale-110 transition-transform">
              <Shield className="h-12 w-12 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our <span className="text-blue-600">Leadership</span> Philosophy
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We believe in servant leadership, transparency, and empowering every team member to make a difference.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                color: 'blue',
                title: 'Compassionate Leadership',
                description: 'We lead with empathy and understanding, putting the needs of the communities we serve first.'
              },
              {
                icon: Target,
                color: 'green',
                title: 'Impact-Driven',
                description: 'Every decision is measured by its potential to create positive, sustainable change.'
              },
              {
                icon: Zap,
                color: 'amber',
                title: 'Innovative Solutions',
                description: 'We embrace creativity and technology to solve complex social challenges.'
              }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className={`inline-flex p-4 bg-${item.color}-100 rounded-xl mb-6`}>
                  <item.icon className={`h-8 w-8 text-${item.color}-600`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl opacity-75 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
            <div className="relative bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-16 text-center text-white overflow-hidden">
              <div className="absolute inset-0 bg-cover bg-center opacity-10"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3')` }}>
              </div>
              
              <div className="relative">
                <div className="inline-flex p-6 bg-white/20 backdrop-blur-sm rounded-3xl mb-8 border border-white/30">
                  <Sparkles className="h-16 w-16 text-amber-300" />
                </div>
                
                <h2 className="text-5xl font-bold mb-6">
                  Join Our <span className="text-amber-300">Mission</span>
                </h2>
                
                <p className="text-xl text-blue-200 max-w-2xl mx-auto mb-10">
                  Be part of a team that's making a real difference in the world. Your skills can help illuminate lives.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Link
                    to="/careers"
                    className="group inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all duration-300 hover:scale-105 shadow-lg"
                  >
                    <Briefcase className="h-5 w-5 mr-3" />
                    View Open Positions
                    <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  
                  <Link
                    to="/volunteer"
                    className="group inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all duration-300 hover:scale-105"
                  >
                    <Heart className="h-5 w-5 mr-3" />
                    Volunteer Opportunities
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Member Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="relative w-full max-w-4xl animate-scale-in">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-xl opacity-50"></div>
            <div className="relative bg-white rounded-3xl overflow-hidden">
              
              {/* Close button */}
              <button
                onClick={closeMemberModal}
                className="absolute top-6 right-6 z-10 p-4 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-300 hover:scale-110"
              >
                <ChevronLeft className="h-6 w-6 text-gray-700" />
              </button>
              
              {/* Member header */}
              <div className="relative h-96">
                <img
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                
                {/* Founder Badge in Modal */}
                {selectedMember.isFounder && (
                  <div className="absolute top-6 left-6">
                    <div className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 rounded-full shadow-lg">
                      <Crown className="h-5 w-5 text-white" />
                      <span className="text-white font-semibold">Founder & CEO</span>
                    </div>
                  </div>
                )}
                
                <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
                  <h3 className="text-5xl font-bold mb-3">{selectedMember.name}</h3>
                  <p className="text-2xl text-blue-200">{selectedMember.role}</p>
                </div>
              </div>
              
              {/* Member details */}
              <div className="p-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                  <div className="lg:col-span-2">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6">About</h4>
                    <p className="text-gray-700 text-lg leading-relaxed mb-8">
                      {selectedMember.bio}
                    </p>
                    
                    <div className="flex items-center text-gray-600 text-lg mb-8">
                      <MapPin className="h-6 w-6 mr-3 text-blue-600" />
                      {selectedMember.location}
                    </div>
                  </div>
                  
                  <div>
                    <div className="bg-gradient-to-br from-blue-50 to-amber-50 rounded-2xl p-8">
                      <h5 className="font-bold text-gray-900 text-xl mb-6">Connect</h5>
                      <div className="flex space-x-4">
                        <a 
                          href={selectedMember.social.linkedin}
                          className="p-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 hover:scale-110 shadow-lg"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Linkedin className="h-6 w-6" />
                        </a>
                        <a 
                          href={selectedMember.social.twitter}
                          className="p-4 bg-blue-400 text-white rounded-xl hover:bg-blue-500 transition-all duration-300 hover:scale-110 shadow-lg"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Twitter className="h-6 w-6" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animate-fade-in {
          animation: fade-in-up 0.5s ease-out;
        }
        
        .animate-fade-in-up {
          opacity: 0;
          animation: fade-in-up 0.6s ease-out forwards;
        }
        
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default Team;