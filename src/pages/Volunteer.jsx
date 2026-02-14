import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, Heart, Clock, MapPin, Calendar, Award,
  Star, CheckCircle, ArrowRight, Mail, Phone,
  Globe, Target, Zap, Sparkles, BookOpen,
  Shield, TrendingUp, ExternalLink, Download,
  MessageCircle, Video, Image as ImageIcon,
  Users as TeamIcon, Award as Trophy, Bookmark
} from 'lucide-react';

const Volunteer = () => {
  const [activeTab, setActiveTab] = useState('opportunities');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    skills: '',
    availability: '',
    message: '',
  });

  const opportunities = [
    {
      title: 'Community Outreach Volunteer',
      location: 'Nairobi, Kenya',
      duration: '3-6 months',
      commitment: '15-20 hours/week',
      description: 'Engage with local communities, conduct needs assessments, and help implement programs.',
      skills: ['Communication', 'Community Engagement', 'Languages'],
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      title: 'Education Program Assistant',
      location: 'Kisumu, Kenya',
      duration: '6-12 months',
      commitment: '20-25 hours/week',
      description: 'Support teachers, organize educational materials, and mentor students.',
      skills: ['Teaching', 'Mentoring', 'Organization'],
      icon: BookOpen,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      title: 'Healthcare Campaign Volunteer',
      location: 'Mombasa, Kenya',
      duration: '2-4 months',
      commitment: '10-15 hours/week',
      description: 'Assist in health awareness campaigns and mobile clinic operations.',
      skills: ['Healthcare', 'First Aid', 'Communication'],
      icon: Heart,
      color: 'text-red-600',
      bg: 'bg-red-50'
    },
    {
      title: 'Environmental Conservation',
      location: 'Eldoret, Kenya',
      duration: 'Flexible',
      commitment: 'Flexible hours',
      description: 'Participate in tree planting, clean-up drives, and environmental education.',
      skills: ['Environmental Science', 'Physical Work', 'Teamwork'],
      icon: Globe,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50'
    },
    {
      title: 'Digital Content Creator',
      location: 'Remote',
      duration: 'Ongoing',
      commitment: '10-15 hours/week',
      description: 'Create social media content, blog posts, and promotional materials.',
      skills: ['Writing', 'Design', 'Social Media'],
      icon: Video,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      title: 'Fundraising Coordinator',
      location: 'Any Location',
      duration: '6-12 months',
      commitment: '15-20 hours/week',
      description: 'Plan and execute fundraising campaigns and donor engagement.',
      skills: ['Fundraising', 'Communication', 'Planning'],
      icon: TrendingUp,
      color: 'text-amber-600',
      bg: 'bg-amber-50'
    },
  ];

  const benefits = [
    { title: 'Skill Development', description: 'Gain valuable experience and skills', icon: Star },
    { title: 'Community Impact', description: 'Make a real difference in lives', icon: Heart },
    { title: 'Networking', description: 'Connect with like-minded individuals', icon: Users },
    { title: 'Certification', description: 'Receive volunteer recognition', icon: Award },
    { title: 'Flexible Hours', description: 'Volunteer on your schedule', icon: Clock },
    { title: 'Travel Opportunities', description: 'Experience different communities', icon: Globe },
  ];

  const testimonials = [
    {
      name: 'Michael Kariuki',
      role: 'Education Volunteer',
      quote: 'Volunteering with LightCare transformed my perspective. The impact we make is real and measurable.',
      duration: '6 months',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
    },
    {
      name: 'Sarah Omondi',
      role: 'Healthcare Volunteer',
      quote: 'The support and training provided helped me grow both personally and professionally.',
      duration: '4 months',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b786d4d3?w=400&h=400&fit=crop'
    },
    {
      name: 'David Wangari',
      role: 'Environmental Volunteer',
      quote: 'Seeing communities transform because of our work is the most rewarding experience.',
      duration: '8 months',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop'
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert('Volunteer application submitted successfully!');
    setFormData({
      name: '',
      email: '',
      phone: '',
      location: '',
      skills: '',
      availability: '',
      message: '',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900/90 to-blue-800/90 py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=2000&q=80')` }}>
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
                <Star className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Join Our <span className="text-amber-300">Volunteer</span> Team
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Become part of a passionate community creating real change. Your time and skills can transform lives across East Africa.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">200+</div>
              <div className="text-blue-200">Active Volunteers</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">15</div>
              <div className="text-blue-200">Programs Supported</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">95%</div>
              <div className="text-blue-200">Volunteer Satisfaction</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">4</div>
              <div className="text-blue-200">Countries</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {['opportunities', 'benefits', 'apply'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeTab === 'opportunities' && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Volunteer Opportunities</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Find the perfect role that matches your skills and passion
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {opportunities.map((opp, index) => {
                  const Icon = opp.icon;
                  return (
                    <div key={index} className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                      <div className="p-6">
                        <div className={`inline-flex p-3 rounded-xl ${opp.bg} ${opp.color} mb-4`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                          {opp.title}
                        </h3>
                        
                        <div className="space-y-3 mb-4">
                          <div className="flex items-center text-sm text-gray-600">
                            <MapPin className="h-4 w-4 mr-2" />
                            {opp.location}
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <Clock className="h-4 w-4 mr-2" />
                            {opp.duration}
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <Calendar className="h-4 w-4 mr-2" />
                            {opp.commitment}
                          </div>
                        </div>
                        
                        <p className="text-gray-600 mb-4">{opp.description}</p>
                        
                        <div className="mb-6">
                          <div className="text-sm font-semibold text-gray-900 mb-2">Required Skills:</div>
                          <div className="flex flex-wrap gap-2">
                            {opp.skills.map((skill, idx) => (
                              <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <button
                          onClick={() => setActiveTab('apply')}
                          className="w-full text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center group/btn"
                        >
                          Apply Now
                          <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'benefits' && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Volunteer With Us</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Experience personal growth while making a meaningful impact
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={index} className="bg-white rounded-2xl shadow-xl p-6 text-center">
                      <div className="inline-flex p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl mb-4">
                        <Icon className="h-8 w-8 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  );
                })}
              </div>
              
              {/* Volunteer Testimonials */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Volunteer Stories</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="bg-white rounded-2xl shadow-xl p-6">
                      <div className="flex items-center mb-4">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full mr-4"
                        />
                        <div>
                          <div className="font-semibold text-gray-900">{testimonial.name}</div>
                          <div className="text-sm text-gray-600">{testimonial.role} • {testimonial.duration}</div>
                        </div>
                      </div>
                      <p className="text-gray-700 italic">"{testimonial.quote}"</p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Additional Info */}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">What to Expect</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                        <span>Comprehensive orientation and training</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                        <span>Supportive team environment</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                        <span>Clear role expectations and goals</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                        <span>Regular feedback and recognition</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Requirements</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                        <span>Minimum age: 18 years</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                        <span>Commitment to our values</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                        <span>Willingness to learn and adapt</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                        <span>Background check for certain roles</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'apply' && (
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Apply to Volunteer</h2>
                <p className="text-xl text-gray-600">
                  Start your journey with LightCare Foundation today
                </p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="John Doe"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="john@example.com"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="+254 712 345 678"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Location *
                      </label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="City, Country"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Skills & Experience *
                      </label>
                      <textarea
                        name="skills"
                        value={formData.skills}
                        onChange={handleInputChange}
                        required
                        rows="3"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Describe your skills, experience, and interests..."
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Availability *
                      </label>
                      <input
                        type="text"
                        name="availability"
                        value={formData.availability}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Hours per week, preferred days..."
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Additional Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Tell us why you want to volunteer with LightCare..."
                    />
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="terms"
                      required
                      className="h-4 w-4 text-blue-600 rounded"
                    />
                    <label htmlFor="terms" className="ml-2 text-sm text-gray-700">
                      I agree to the terms and conditions and understand that this is a volunteer position
                    </label>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center justify-center"
                  >
                    <Heart className="h-5 w-5 mr-2" />
                    Submit Application
                  </button>
                </form>
              </div>
              
              {/* Contact Info */}
              <div className="mt-8 text-center text-gray-600">
                <p className="mb-2">Questions about volunteering? Contact us:</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a href="mailto:volunteer@lightcare.org" className="flex items-center text-blue-600 hover:text-blue-700">
                    <Mail className="h-4 w-4 mr-2" />
                    volunteer@lightcare.org
                  </a>
                  <a href="tel:+254701766236" className="flex items-center text-blue-600 hover:text-blue-700">
                    <Phone className="h-4 w-4 mr-2" />
                    +254 785 262 817
                  </a>
                  <a href="https://wa.me/254701766236" target="_blank" rel="noopener noreferrer" className="flex items-center text-green-600 hover:text-green-700">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join our community of changemakers and start your volunteer journey today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setActiveTab('apply')}
              className="px-8 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              <Users className="h-5 w-5 mr-2" />
              Apply Now
            </button>
            <Link
              to="/programs"
              className="px-8 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
            >
              Browse Programs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Volunteer;