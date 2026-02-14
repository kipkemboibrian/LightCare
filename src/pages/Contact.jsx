import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, Phone, MapPin, Send, Clock, CheckCircle, 
  MessageCircle, Globe, Users, Heart, Shield, 
  Sparkles, ArrowRight, Briefcase, Calendar, 
  Facebook, Twitter, Instagram, Linkedin, 
  MessageSquare, PhoneCall, Map, Navigation,
  Download, Printer, Copy, ExternalLink
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState('contact');

  const inquiryTypes = [
    { id: 'general', name: 'General Inquiry', icon: <MessageSquare className="h-4 w-4" /> },
    { id: 'donation', name: 'Donation', icon: <Heart className="h-4 w-4" /> },
    { id: 'volunteer', name: 'Volunteer', icon: <Users className="h-4 w-4" /> },
    { id: 'partnership', name: 'Partnership', icon: <Briefcase className="h-4 w-4" /> },
    { id: 'media', name: 'Media', icon: <Globe className="h-4 w-4" /> },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // For WhatsApp integration
    if (formData.phone) {
      const whatsappMessage = `New Contact Form Submission:\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nSubject: ${formData.subject}\nMessage: ${formData.message}`;
      const encodedMessage = encodeURIComponent(whatsappMessage);
      window.open(`https://wa.me/254701766236?text=${encodedMessage}`, '_blank');
    }
    
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '', inquiryType: 'general' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleTypeChange = (typeId) => {
    setFormData({
      ...formData,
      inquiryType: typeId
    });
  };

  const openWhatsApp = () => {
    const message = "Hello LightCare Foundation, I'd like to get more information about your work.";
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/254701766236?text=${encodedMessage}`, '_blank');
  };

  const openMap = () => {
    const address = "KVDA Plaza, Eldoret, Kenya";
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  };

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
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full">
                <MessageCircle className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-amber-500 to-orange-400 rounded-full">
                <PhoneCall className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full">
                <Map className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Get In <span className="text-amber-300">Touch</span>
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Connect with us to learn more, collaborate, or join our mission of creating positive change.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveTab('contact')}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center space-x-2 ${
                activeTab === 'contact'
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <MessageCircle className="h-5 w-5" />
              <span>Contact Form</span>
            </button>
            <button
              onClick={() => setActiveTab('locations')}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center space-x-2 ${
                activeTab === 'locations'
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <MapPin className="h-5 w-5" />
              <span>Our Locations</span>
            </button>
            <button
              onClick={() => setActiveTab('resources')}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center space-x-2 ${
                activeTab === 'resources'
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Download className="h-5 w-5" />
              <span>Resources</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeTab === 'contact' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">Send us a Message</h2>
                    <button
                      onClick={openWhatsApp}
                      className="flex items-center text-green-600 hover:text-green-700 font-medium"
                    >
                      <MessageCircle className="h-5 w-5 mr-2" />
                      Chat on WhatsApp
                    </button>
                  </div>
                  
                  {isSubmitted && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                      <div>
                        <span className="text-green-700 font-medium">Message Sent Successfully!</span>
                        <p className="text-green-600 text-sm">We'll get back to you within 24 hours.</p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Inquiry Type */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Type of Inquiry *
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {inquiryTypes.map((type) => (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => handleTypeChange(type.id)}
                            className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 ${
                              formData.inquiryType === type.id
                                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {type.icon}
                            <span>{type.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="+254 785 262 817"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Subject *
                        </label>
                        <input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="How can we help?"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="6"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        placeholder="Tell us about your inquiry or how we can collaborate..."
                      ></textarea>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-500">
                        * Required fields
                      </div>
                      <button
                        type="submit"
                        className="group bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 hover:scale-105 flex items-center"
                      >
                        <Send className="h-5 w-5 mr-2" />
                        Send Message
                        <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                {/* Quick Contact */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
                  <div className="flex items-center mb-6">
                    <PhoneCall className="h-6 w-6 text-amber-300 mr-3" />
                    <h3 className="text-xl font-bold">Quick Contact</h3>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <Phone className="h-5 w-5 mr-3 text-blue-200" />
                          <h4 className="font-semibold">Phone</h4>
                        </div>
                        <button 
                          onClick={() => window.open('tel:+254701766236', '_self')}
                          className="text-sm bg-white/20 px-3 py-1 rounded-lg hover:bg-white/30"
                        >
                          Call Now
                        </button>
                      </div>
                      <p className="text-blue-200">+254 785 262 817</p>
                    </div>

                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <MessageCircle className="h-5 w-5 mr-3 text-blue-200" />
                          <h4 className="font-semibold">WhatsApp</h4>
                        </div>
                        <button 
                          onClick={openWhatsApp}
                          className="text-sm bg-green-500/90 px-3 py-1 rounded-lg hover:bg-green-500"
                        >
                          Chat Now
                        </button>
                      </div>
                      <p className="text-blue-200">Direct WhatsApp chat</p>
                    </div>

                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <Mail className="h-5 w-5 mr-3 text-blue-200" />
                          <h4 className="font-semibold">Email</h4>
                        </div>
                        <button 
                          onClick={() => window.open('mailto:info@lightcarefoundation.org', '_self')}
                          className="text-sm bg-white/20 px-3 py-1 rounded-lg hover:bg-white/30"
                        >
                          Email Now
                        </button>
                      </div>
                      <p className="text-blue-200">info@lightcarefoundation.org</p>
                      <p className="text-blue-200 text-sm">support@lightcarefoundation.org</p>
                    </div>

                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <Clock className="h-5 w-5 mr-3 text-blue-200" />
                          <h4 className="font-semibold">Office Hours</h4>
                        </div>
                      </div>
                      <div className="text-blue-200 space-y-1">
                        <p className="text-sm">Mon-Fri: 8:00 AM - 5:00 PM</p>
                        <p className="text-sm">Sat: 9:00 AM - 1:00 PM</p>
                        <p className="text-sm">Sun: Closed</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Location Map */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Our Location</h3>
                    <Navigation className="h-5 w-5 text-blue-600" />
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <MapPin className="h-5 w-5 text-blue-600 mr-3 mt-1" />
                      <div>
                        <h4 className="font-medium text-gray-900">Headquarters</h4>
                        <p className="text-gray-600">KVDA Plaza, Eldoret, Kenya</p>
                      </div>
                    </div>
                    
                    <div 
                      className="relative h-48 rounded-xl overflow-hidden cursor-pointer group"
                      onClick={openMap}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10"></div>
                      <div className="absolute inset-0 bg-gray-200 flex items-center justify-center z-0">
                        <div className="text-center">
                          <Map className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-600">Click to view on map</p>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={openMap}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-colors flex items-center justify-center"
                    >
                      <MapPin className="h-5 w-5 mr-2" />
                      Get Directions
                    </button>
                  </div>
                </div>

                {/* Social Media */}
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
                  <div className="flex items-center mb-6">
                    <Globe className="h-6 w-6 text-white mr-3" />
                    <h3 className="text-xl font-bold">Connect With Us</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <a href="#" className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/30 transition-colors">
                      <Facebook className="h-6 w-6 mx-auto mb-2" />
                      <span className="text-sm">Facebook</span>
                    </a>
                    <a href="#" className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/30 transition-colors">
                      <Twitter className="h-6 w-6 mx-auto mb-2" />
                      <span className="text-sm">Twitter</span>
                    </a>
                    <a href="#" className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/30 transition-colors">
                      <Instagram className="h-6 w-6 mx-auto mb-2" />
                      <span className="text-sm">Instagram</span>
                    </a>
                    <a href="#" className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/30 transition-colors">
                      <Linkedin className="h-6 w-6 mx-auto mb-2" />
                      <span className="text-sm">LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'locations' && (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Our Locations</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-blue-100 rounded-xl mr-4">
                      <MapPin className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">Headquarters</h3>
                      <p className="text-sm text-gray-600">Main Office</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">
                    KVDA Plaza, Eldoret, Kenya<br />
                    Ground Floor, Office 12
                  </p>
                  <button 
                    onClick={() => window.open('tel:+254701766236', '_self')}
                    className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                  >
                    +254 785 262 817 →
                  </button>
                </div>

                <div className="bg-green-50 rounded-2xl p-6 border border-green-100">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-green-100 rounded-xl mr-4">
                      <Users className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">Community Center</h3>
                      <p className="text-sm text-gray-600">Programs & Workshops</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">
                    LightsCare Community Hub<br />
                    Nairobi, Kenya
                  </p>
                  <button 
                    onClick={() => window.open('mailto:community@lightcarefoundation.org', '_self')}
                    className="text-green-600 hover:text-green-700 font-medium text-sm"
                  >
                    Email Us →
                  </button>
                </div>

                <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-amber-100 rounded-xl mr-4">
                      <Heart className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">Volunteer Center</h3>
                      <p className="text-sm text-gray-600">Join Our Team</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">
                    Volunteer Coordination Office<br />
                    Mombasa, Kenya
                  </p>
                  <Link 
                    to="/volunteer"
                    className="text-amber-600 hover:text-amber-700 font-medium text-sm"
                  >
                    Learn More →
                  </Link>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'resources' && (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Contact Resources</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <a href="#" className="bg-gray-50 rounded-xl p-6 hover:bg-blue-50 transition-colors group">
                  <div className="flex items-center mb-4">
                    <Download className="h-6 w-6 text-blue-600 mr-3" />
                    <h3 className="font-bold text-gray-900">Contact Forms</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">Download printable contact forms and templates</p>
                  <span className="text-blue-600 text-sm font-medium group-hover:text-blue-700">
                    Download →
                  </span>
                </a>

                <a href="#" className="bg-gray-50 rounded-xl p-6 hover:bg-green-50 transition-colors group">
                  <div className="flex items-center mb-4">
                    <Copy className="h-6 w-6 text-green-600 mr-3" />
                    <h3 className="font-bold text-gray-900">Partner Information</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">Information for corporate partners and sponsors</p>
                  <span className="text-green-600 text-sm font-medium group-hover:text-green-700">
                    View Details →
                  </span>
                </a>

                <a href="#" className="bg-gray-50 rounded-xl p-6 hover:bg-amber-50 transition-colors group">
                  <div className="flex items-center mb-4">
                    <Printer className="h-6 w-6 text-amber-600 mr-3" />
                    <h3 className="font-bold text-gray-900">Media Kit</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">Press releases, logos, and media resources</p>
                  <span className="text-amber-600 text-sm font-medium group-hover:text-amber-700">
                    Download Kit →
                  </span>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Frequently Asked <span className="text-blue-600">Questions</span>
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Find quick answers to common questions about contacting us
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-bold text-gray-900 mb-3">What's the best way to reach you?</h3>
              <p className="text-gray-600">
                For immediate assistance, WhatsApp is fastest (+254 785 262 817). For detailed inquiries, email us at info@lightcarefoundation.org.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-bold text-gray-900 mb-3">What are your office hours?</h3>
              <p className="text-gray-600">
                Monday to Friday: 8:00 AM - 5:00 PM EAT. Saturday: 9:00 AM - 1:00 PM EAT. We're closed on Sundays and public holidays.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-bold text-gray-900 mb-3">Can I visit your office?</h3>
              <p className="text-gray-600">
                Yes! Our headquarters are at KVDA Plaza, Eldoret. Please schedule an appointment first via phone or email.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-bold text-gray-900 mb-3">How quickly will you respond?</h3>
              <p className="text-gray-600">
                We respond to all inquiries within 24 hours during business days. WhatsApp messages typically get faster responses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-3xl p-12 text-center text-white">
            <div className="inline-flex p-5 bg-white/20 backdrop-blur-sm rounded-full mb-8">
              <PhoneCall className="h-12 w-12 text-amber-300" />
            </div>
            
            <h2 className="text-4xl font-bold mb-6">
              Emergency <span className="text-amber-300">Contact</span>
            </h2>
            
            <p className="text-xl text-red-100 max-w-2xl mx-auto mb-10">
              For urgent matters requiring immediate attention outside of business hours
            </p>
            
            <div className="space-y-6 max-w-2xl mx-auto">
              <button 
                onClick={() => window.open('tel:+254701766236', '_self')}
                className="w-full bg-white text-red-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg text-lg flex items-center justify-center"
              >
                <Phone className="h-6 w-6 mr-3" />
                Emergency Call: +254 785 262 817
              </button>
              
              <button 
                onClick={openWhatsApp}
                className="w-full border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all duration-300 hover:scale-105 flex items-center justify-center"
              >
                <MessageCircle className="h-6 w-6 mr-3" />
                Emergency WhatsApp Chat
              </button>
            </div>
            
            <p className="text-sm text-red-200 mt-8">
              Use this contact only for genuine emergencies. For non-urgent matters, please use our regular contact channels.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;