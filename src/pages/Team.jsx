import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, Mail, Linkedin, Twitter, Facebook, 
  Heart, Award, ChevronLeft, Phone, MapPin, 
  Calendar, Briefcase, GraduationCap, ArrowRight, 
  Sparkles, Target, Shield, Zap, Globe, Star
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
      name: 'Sarah Johnson',
      role: 'Executive Director',
      bio: 'With over 15 years of experience in non-profit leadership and sustainable development across 30+ countries.',
      image: 'https://i.postimg.cc/Y2dC9pzC/testimonial1.jpg',
      department: 'leadership',
      email: 'sarah@lightcarefoundation.org',
      phone: '+1 (555) 123-4567',
      location: 'New York, USA',
      joined: '2015',
      education: 'MBA, Harvard Business School',
      achievements: ['Global Humanitarian Award 2022', 'Forbes 30 Under 30'],
      social: {
        linkedin: '#',
        twitter: '#',
        facebook: '#'
      }
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Program Director',
      bio: 'Specializes in community development and sustainable projects with expertise in environmental conservation.',
      image: 'https://i.postimg.cc/TYjWvVXQ/testimonial2.jpg',
      department: 'leadership',
      email: 'michael@lightcarefoundation.org',
      phone: '+1 (555) 234-5678',
      location: 'San Francisco, USA',
      joined: '2018',
      education: 'MSc Environmental Science, Stanford',
      achievements: ['UN Sustainable Development Advocate', 'Community Impact Award'],
      social: {
        linkedin: '#',
        twitter: '#',
        facebook: '#'
      }
    },
    {
      id: 3,
      name: 'Dr. Amina Hassan',
      role: 'Health Program Manager',
      bio: 'Medical doctor with 12 years of experience in public health and community healthcare initiatives.',
      image: 'https://i.postimg.cc/4yV7bjPN/testimonial3.jpg',
      department: 'programs',
      email: 'amina@lightcarefoundation.org',
      phone: '+1 (555) 345-6789',
      location: 'Nairobi, Kenya',
      joined: '2019',
      education: 'MD, University of Nairobi',
      achievements: ['WHO Public Health Excellence', 'Global Health Innovator'],
      social: {
        linkedin: '#',
        twitter: '#',
        facebook: '#'
      }
    },
    {
      id: 4,
      name: 'Raj Patel',
      role: 'Education Coordinator',
      bio: 'Former teacher with passion for educational equity and innovative learning solutions.',
      image: 'https://i.postimg.cc/GpTwD5G8/team4.jpg',
      department: 'programs',
      email: 'raj@lightcarefoundation.org',
      phone: '+1 (555) 456-7890',
      location: 'Mumbai, India',
      joined: '2020',
      education: 'MA Education, University of Oxford',
      achievements: ['Education Innovation Award', 'UNESCO Fellow'],
      social: {
        linkedin: '#',
        twitter: '#',
        facebook: '#'
      }
    },
    {
      id: 5,
      name: 'Maria Garcia',
      role: 'Operations Director',
      bio: 'Expert in non-profit operations, logistics, and resource management across global projects.',
      image: 'https://i.postimg.cc/KjPpSdGc/team5.jpg',
      department: 'operations',
      email: 'maria@lightcarefoundation.org',
      phone: '+1 (555) 567-8901',
      location: 'Madrid, Spain',
      joined: '2016',
      education: 'MPA, London School of Economics',
      achievements: ['Operational Excellence Award', 'Logistics Innovator'],
      social: {
        linkedin: '#',
        twitter: '#',
        facebook: '#'
      }
    },
    {
      id: 6,
      name: 'David Kim',
      role: 'Technology Lead',
      bio: 'Tech entrepreneur turned philanthropist, creating digital solutions for social impact.',
      image: 'https://i.postimg.cc/BnP3Jd7W/team6.jpg',
      department: 'operations',
      email: 'david@lightcarefoundation.org',
      phone: '+1 (555) 678-9012',
      location: 'Seoul, South Korea',
      joined: '2021',
      education: 'Computer Science, MIT',
      achievements: ['Tech for Good Award', 'Digital Innovation Leader'],
      social: {
        linkedin: '#',
        twitter: '#',
        facebook: '#'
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
    <div className="bg-gradient-to-b from-white to-blue-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900/90 to-blue-800/90 py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://i.postimg.cc/3Nm0qr4J/bg.jpg')` }}>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center space-x-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-amber-500 to-orange-400 rounded-full">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full">
                <Target className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Meet Our <span className="text-amber-300">Team</span>
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Passionate professionals dedicated to illuminating lives and creating lasting positive change around the world.
            </p>
          </div>
        </div>
      </section>

      {/* Department Filter */}
      <section className="py-12 bg-white">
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
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center space-x-3 ${
                  activeDepartment === dept.id
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>{dept.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMembers.map((member) => (
              <div 
                key={member.id} 
                className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${
                      member.department === 'leadership' ? 'bg-blue-600' :
                      member.department === 'programs' ? 'bg-green-600' :
                      'bg-purple-600'
                    }`}>
                      {member.department === 'leadership' ? 'Leadership' :
                       member.department === 'programs' ? 'Programs' : 'Operations'}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="text-white font-bold text-lg">{member.name}</div>
                    <div className="text-blue-200 text-sm">{member.role}</div>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 mb-6 line-clamp-3">{member.bio}</p>
                  
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="h-4 w-4 mr-2" />
                      {member.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-2" />
                      Since {member.joined}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-3">
                      <a 
                        href={`mailto:${member.email}`}
                        className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                        title="Email"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                      <a 
                        href={member.social.linkedin}
                        className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                        title="LinkedIn"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                      <a 
                        href={member.social.twitter}
                        className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                        title="Twitter"
                      >
                        <Twitter className="h-4 w-4" />
                      </a>
                    </div>
                    
                    <button
                      onClick={() => openMemberModal(member)}
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center"
                    >
                      View Profile
                      <ArrowRight className="h-4 w-4 ml-1" />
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
            <div className="inline-flex p-4 bg-gradient-to-r from-blue-500 to-amber-400 rounded-full mb-6">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our <span className="text-blue-600">Leadership</span> Philosophy
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We believe in servant leadership, transparency, and empowering every team member to make a difference.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="inline-flex p-3 bg-blue-100 rounded-xl mb-6">
                <Heart className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Compassionate Leadership</h3>
              <p className="text-gray-600">
                We lead with empathy and understanding, putting the needs of the communities we serve first.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="inline-flex p-3 bg-green-100 rounded-xl mb-6">
                <Target className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Impact-Driven</h3>
              <p className="text-gray-600">
                Every decision is measured by its potential to create positive, sustainable change.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="inline-flex p-3 bg-amber-100 rounded-xl mb-6">
                <Zap className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Innovative Solutions</h3>
              <p className="text-gray-600">
                We embrace creativity and technology to solve complex social challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-12 text-center text-white">
            <div className="inline-flex p-5 bg-white/20 backdrop-blur-sm rounded-full mb-8">
              <Sparkles className="h-12 w-12 text-amber-300" />
            </div>
            
            <h2 className="text-4xl font-bold mb-6">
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
      </section>

      {/* Member Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              {/* Close button */}
              <button
                onClick={closeMemberModal}
                className="absolute top-6 right-6 z-10 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
              >
                <ChevronLeft className="h-5 w-5 text-gray-700" />
              </button>
              
              {/* Member header */}
              <div className="relative h-64">
                <img
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-3xl font-bold mb-2">{selectedMember.name}</h3>
                  <div className="text-xl text-blue-200">{selectedMember.role}</div>
                </div>
              </div>
              
              {/* Member details */}
              <div className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <h4 className="text-xl font-bold text-gray-900 mb-4">About</h4>
                    <p className="text-gray-700 mb-8">{selectedMember.bio}</p>
                    
                    <h4 className="text-xl font-bold text-gray-900 mb-4">Achievements</h4>
                    <div className="space-y-3">
                      {selectedMember.achievements.map((achievement, index) => (
                        <div key={index} className="flex items-center">
                          <Award className="h-5 w-5 text-amber-500 mr-3" />
                          <span className="text-gray-700">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="bg-blue-50 rounded-2xl p-6">
                      <h5 className="font-bold text-gray-900 mb-4">Contact Information</h5>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <Mail className="h-5 w-5 text-blue-600 mr-3" />
                          <a href={`mailto:${selectedMember.email}`} className="text-blue-600 hover:text-blue-700">
                            {selectedMember.email}
                          </a>
                        </div>
                        <div className="flex items-center">
                          <Phone className="h-5 w-5 text-blue-600 mr-3" />
                          <a href={`tel:${selectedMember.phone}`} className="text-blue-600 hover:text-blue-700">
                            {selectedMember.phone}
                          </a>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-5 w-5 text-blue-600 mr-3" />
                          <span className="text-gray-700">{selectedMember.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 rounded-2xl p-6">
                      <h5 className="font-bold text-gray-900 mb-4">Background</h5>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <GraduationCap className="h-5 w-5 text-gray-600 mr-3" />
                          <span className="text-gray-700">{selectedMember.education}</span>
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-5 w-5 text-gray-600 mr-3" />
                          <span className="text-gray-700">Team member since {selectedMember.joined}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-4">
                      <a 
                        href={selectedMember.social.linkedin}
                        className="p-3 bg-blue-100 text-blue-600 rounded-xl hover:bg-blue-200 transition-colors"
                      >
                        <Linkedin className="h-5 w-5" />
                      </a>
                      <a 
                        href={selectedMember.social.twitter}
                        className="p-3 bg-blue-100 text-blue-600 rounded-xl hover:bg-blue-200 transition-colors"
                      >
                        <Twitter className="h-5 w-5" />
                      </a>
                      <a 
                        href={selectedMember.social.facebook}
                        className="p-3 bg-blue-100 text-blue-600 rounded-xl hover:bg-blue-200 transition-colors"
                      >
                        <Facebook className="h-5 w-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Team;