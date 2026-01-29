import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Menu, X, Heart, Users, Calendar, 
  Image as ImageIcon, BookOpen, Mail, 
  ArrowRight, Home, ChevronDown, ChevronUp,
  Phone, MessageCircle, MapPin,
  MessageSquare, ExternalLink,
  Briefcase, Target, Award, HelpCircle,
  Shield, Globe, Zap, Star, Droplets,
  Sparkles, Rocket, Palette, Cpu
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);
  const [isQuickLinksOpen, setIsQuickLinksOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setIsProgramsOpen(false);
    setIsQuickLinksOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Main navigation items with colors
  const mainNavItems = [
    { name: 'Home', path: '/', icon: <Home className="h-4 w-4" />, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Team', path: '/team', icon: <Users className="h-4 w-4" />, color: 'text-purple-600', bg: 'bg-purple-50' },
    { name: 'Events', path: '/events', icon: <Calendar className="h-4 w-4" />, color: 'text-green-600', bg: 'bg-green-50' },
    { name: 'Gallery', path: '/gallery', icon: <ImageIcon className="h-4 w-4" />, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { name: 'Blog', path: '/blog', icon: <BookOpen className="h-4 w-4" />, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  // Programs sub-items
  const programsItems = [
    { name: 'Youth Empowerment', path: '/programs/youth', icon: <Sparkles className="h-4 w-4" />, color: 'text-amber-600', bg: 'bg-amber-50' },
    { name: 'Education Support', path: '/programs/education', icon: <BookOpen className="h-4 w-4" />, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Healthcare Initiative', path: '/programs/healthcare', icon: <Heart className="h-4 w-4" />, color: 'text-red-600', bg: 'bg-red-50' },
    { name: 'Community Development', path: '/programs/community', icon: <Users className="h-4 w-4" />, color: 'text-green-600', bg: 'bg-green-50' },
    { name: 'Tech & Innovation', path: '/programs/tech', icon: <Cpu className="h-4 w-4" />, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  // Quick links (all secondary links moved here)
  const quickLinks = [
    { name: 'Donate', path: '/donate', icon: <Heart className="h-3 w-3" />, color: 'text-red-600', bg: 'bg-red-50' },
    { name: 'Volunteer', path: '/volunteer', icon: <Users className="h-3 w-3" />, color: 'text-green-600', bg: 'bg-green-50' },
    { name: 'Careers', path: '/careers', icon: <Briefcase className="h-3 w-3" />, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Impact', path: '/impact', icon: <Target className="h-3 w-3" />, color: 'text-purple-600', bg: 'bg-purple-50' },
    { name: 'Stories', path: '/stories', icon: <Award className="h-3 w-3" />, color: 'text-amber-600', bg: 'bg-amber-50' },
    { name: 'Contact', path: '/contact', icon: <Mail className="h-3 w-3" />, color: 'text-cyan-600', bg: 'bg-cyan-50' },
    { name: 'FAQ', path: '/faq', icon: <HelpCircle className="h-3 w-3" />, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { name: 'About', path: '/about', icon: <Globe className="h-3 w-3" />, color: 'text-gray-600', bg: 'bg-gray-50' },
    { name: 'Partners', path: '/partners', icon: <Users className="h-3 w-3" />, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Annual Report', path: '/report', icon: <BookOpen className="h-3 w-3" />, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  // Contact Info (removed location, WhatsApp - only keeping Call Us)
  const contactInfo = [
    { label: 'Call Us', value: '+254 701 766 236', icon: Phone, color: 'text-blue-600', link: 'tel:+254701766236' },
  ];

  const handleOpenChat = () => {
    window.dispatchEvent(new CustomEvent('openChatbot'));
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/98 backdrop-blur-xl shadow-xl py-2 border-b border-blue-100' 
          : 'bg-white/95 backdrop-blur-lg py-3'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo Section - Hidden on mobile, visible on desktop */}
            <Link to="/" className="hidden lg:flex items-center space-x-3 group min-w-0 flex-shrink-0">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-amber-300 rounded-full blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                
                <div className="relative flex items-center justify-center bg-gradient-to-br from-white to-blue-50 rounded-xl border border-blue-100 shadow-sm overflow-hidden">
                  <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center p-1">
                    <img 
                      src="https://i.postimg.cc/SNFzPCgC/Whats-App-Image-2026-01-27-at-9-55-59-PM.jpg" 
                      alt="LightCare Foundation Logo"
                      className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </div>
              </div>
              
              {/* Brand Name - Full on Desktop */}
              <div className="flex flex-col">
                <div className="flex items-center">
                  <span className="text-xl md:text-2xl lg:text-3xl font-black bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700 bg-clip-text text-transparent tracking-tight leading-none">
                    LightCare Foundation
                  </span>
                  <div className="ml-2 p-1 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full">
                    <Heart className="h-3 w-3 md:h-4 md:w-4 text-white" />
                  </div>
                </div>
                <div className="text-xs font-bold text-blue-700 tracking-wider md:tracking-widest mt-0.5 leading-none">
                  ILLUMINATING LIVES WORLDWIDE
                </div>
              </div>
            </Link>

            {/* Mobile Logo - Only text, no image */}
            <Link to="/" className="lg:hidden">
              <div className="flex flex-col">
                <div className="flex items-center">
                  <span className="text-lg font-black bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent tracking-tight">
                    LightCare
                  </span>
                  <div className="ml-1 p-1 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full">
                    <Heart className="h-2 w-2 text-white" />
                  </div>
                </div>
                <div className="text-[10px] font-bold text-blue-700 tracking-wider">
                  FOUNDATION
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {/* Main Navigation Items */}
              {mainNavItems.map((item) => (
                <div key={item.name} className="relative">
                  <Link
                    to={item.path}
                    className={`group flex items-center space-x-1.5 px-3 py-2.5 rounded-xl transition-all duration-300 ${
                      location.pathname === item.path
                        ? `${item.bg} ${item.color} font-semibold shadow-sm`
                        : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50/50'
                    }`}
                  >
                    <span className={`transition-colors ${
                      location.pathname === item.path 
                        ? item.color 
                        : 'text-gray-500 group-hover:text-blue-500'
                    }`}>
                      {item.icon}
                    </span>
                    <span className="font-medium text-sm whitespace-nowrap">{item.name}</span>
                    {location.pathname === item.path && (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-0.5 bg-gradient-to-r from-blue-500 to-amber-400 rounded-full"></div>
                    )}
                  </Link>
                </div>
              ))}

              {/* Programs Dropdown */}
              <div className="relative group">
                <button className={`group flex items-center space-x-1.5 px-3 py-2.5 rounded-xl transition-all duration-300 ${
                  location.pathname.startsWith('/programs')
                    ? 'bg-amber-50 text-amber-600 font-semibold shadow-sm'
                    : 'text-gray-700 hover:text-amber-600 hover:bg-amber-50/50'
                }`}>
                  <Zap className={`h-4 w-4 ${location.pathname.startsWith('/programs') ? 'text-amber-600' : 'text-gray-500 group-hover:text-amber-500'}`} />
                  <span className="font-medium text-sm whitespace-nowrap">Programs</span>
                  <ChevronDown className="h-3 w-3 ml-1 opacity-60 group-hover:opacity-100" />
                </button>
                
                {/* Programs Dropdown Menu */}
                <div className="absolute top-full left-0 mt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-2">
                    {programsItems.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                          location.pathname === item.path
                            ? `${item.bg} ${item.color} font-medium`
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <div className={`p-1.5 rounded-md ${item.bg} ${item.color}`}>
                          {item.icon}
                        </div>
                        <span className="text-sm font-medium">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Quick Links Dropdown */}
              <div className="relative group">
                <button className="group flex items-center space-x-1.5 px-3 py-2.5 rounded-xl transition-all duration-300 text-gray-700 hover:text-blue-600 hover:bg-blue-50/50">
                  <Globe className="h-4 w-4 text-gray-500 group-hover:text-blue-500" />
                  <span className="font-medium text-sm whitespace-nowrap">More</span>
                  <ChevronDown className="h-3 w-3 ml-1 opacity-60 group-hover:opacity-100" />
                </button>
                
                {/* Quick Links Dropdown Menu */}
                <div className="absolute top-full left-0 mt-2 w-72 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-3">
                    <div className="grid grid-cols-2 gap-2">
                      {quickLinks.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                            location.pathname === item.path
                              ? `${item.bg} ${item.color} font-medium`
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <div className={`p-1.5 rounded-md ${item.bg} ${item.color}`}>
                            {item.icon}
                          </div>
                          <span className="text-sm font-medium">{item.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Special Donate Button - Cooler Style */}
              <div className="ml-2">
                <Link
                  to="/donate"
                  className="group relative overflow-hidden bg-gradient-to-r from-red-500 via-pink-500 to-red-600 text-white px-4 py-2.5 rounded-xl font-bold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-red-500/25 flex items-center space-x-2"
                >
                  <Heart className="h-4 w-4 relative z-10 animate-pulse" />
                  <span className="relative z-10 text-sm whitespace-nowrap">Donate</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute -inset-1 bg-gradient-to-r from-red-400 to-pink-400 rounded-xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                </Link>
              </div>
              
              {/* Chat Button - Always Visible on Desktop Right Side */}
              <button
                onClick={handleOpenChat}
                className="group relative flex items-center space-x-1.5 px-3 py-2.5 rounded-xl transition-all duration-300 text-gray-700 hover:text-green-600 hover:bg-green-50/50 ml-1"
              >
                <div className="relative">
                  <MessageSquare className="h-4 w-4 text-green-600 group-hover:text-green-700" />
                  <div className="absolute -top-1 -right-1">
                    <div className="relative">
                      <div className="absolute animate-ping h-2 w-2 bg-green-400 rounded-full"></div>
                      <div className="relative h-2 w-2 bg-green-500 rounded-full border border-white"></div>
                    </div>
                  </div>
                </div>
                <span className="font-medium text-sm whitespace-nowrap">Chat</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center space-x-2">
              {/* Special Donate Button - Smaller on Mobile */}
              <Link
                to="/donate"
                className="bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1.5 rounded-lg font-semibold text-xs hover:scale-105 transition-all duration-300 flex items-center space-x-1 shadow-md"
              >
                <Heart className="h-3 w-3" />
                <span>Donate</span>
              </Link>
              
              {/* Mobile Chat Button */}
              <button
                onClick={handleOpenChat}
                className="relative p-2 rounded-xl transition-all duration-300 text-gray-700 hover:text-green-600 hover:bg-green-50/50"
              >
                <MessageSquare className="h-5 w-5" />
                <div className="absolute -top-1 -right-1">
                  <div className="relative h-2 w-2 bg-green-500 rounded-full border border-white"></div>
                </div>
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2.5 rounded-xl transition-all duration-300 ${
                  isOpen 
                    ? 'bg-blue-50 text-blue-600 shadow-sm' 
                    : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50/50'
                }`}
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Overlay - Fixed to top with high z-index */}
      <div className={`lg:hidden fixed inset-0 z-[60] transition-all duration-300 ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        {/* Backdrop with gradient overlay */}
        <div 
          className="absolute inset-0 bg-gradient-to-b from-blue-900/90 via-blue-800/85 to-blue-900/90 backdrop-blur-xl"
          onClick={() => setIsOpen(false)}
        ></div>
        
        {/* Mobile Menu Content */}
        <div className="absolute inset-x-0 top-0 h-full overflow-y-auto">
          {/* Mobile Header - Single Title Only */}
          <div className="sticky top-0 z-10 bg-gradient-to-b from-white/95 to-white/90 backdrop-blur-lg border-b border-blue-200 px-4 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl border border-blue-200">
                <Heart className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-lg font-black bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                  Menu
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2.5 bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600 rounded-xl hover:bg-blue-200 transition-colors border border-blue-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main Navigation with Colors */}
          <div className="px-4 py-6 space-y-1">
            <div className="space-y-1">
              {mainNavItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`group flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-300 border border-transparent hover:border-blue-200 ${
                    location.pathname === item.path
                      ? `${item.bg} ${item.color} font-semibold border-blue-300`
                      : 'text-gray-800 hover:text-blue-700 bg-white/90 hover:bg-white/95'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2.5 rounded-lg ${
                      location.pathname === item.path 
                        ? `${item.bg} ${item.color}` 
                        : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600'
                    }`}>
                      {item.icon}
                    </div>
                    <span className="text-base font-medium">{item.name}</span>
                  </div>
                  <ArrowRight className={`h-4 w-4 transition-transform ${
                    location.pathname === item.path ? item.color : 'text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1'
                  }`} />
                </Link>
              ))}

              {/* Programs Accordion in Mobile */}
              <div className="border border-transparent hover:border-blue-200 rounded-xl bg-white/90 hover:bg-white/95 transition-all duration-300">
                <button
                  onClick={() => setIsProgramsOpen(!isProgramsOpen)}
                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl ${
                    location.pathname.startsWith('/programs')
                      ? 'bg-amber-50 text-amber-600 font-semibold border border-amber-300'
                      : 'text-gray-800 hover:text-amber-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2.5 rounded-lg ${
                      location.pathname.startsWith('/programs')
                        ? 'bg-amber-50 text-amber-600'
                        : 'bg-gray-100 text-gray-600 hover:bg-amber-100 hover:text-amber-600'
                    }`}>
                      <Zap className="h-4 w-4" />
                    </div>
                    <span className="text-base font-medium">Programs</span>
                  </div>
                  {isProgramsOpen ? (
                    <ChevronUp className="h-4 w-4 text-gray-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  )}
                </button>
                
                {/* Programs Sub-items */}
                <div className={`px-4 pb-2 overflow-hidden transition-all duration-300 ${
                  isProgramsOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="bg-gradient-to-br from-amber-50/50 to-white/50 rounded-lg p-2 mt-2 space-y-1 border border-amber-100">
                    {programsItems.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                          location.pathname === item.path
                            ? `${item.bg} ${item.color} font-medium`
                            : 'text-gray-700 hover:bg-white hover:shadow-xs'
                        }`}
                      >
                        <div className={`p-1.5 rounded-md ${item.bg} ${item.color}`}>
                          {item.icon}
                        </div>
                        <span className="text-sm font-medium">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links Accordion - Compact Quarter Height */}
          <div className="px-4 py-3">
            <button
              onClick={() => setIsQuickLinksOpen(!isQuickLinksOpen)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-gradient-to-br from-blue-50/50 to-white/50 border border-blue-200 text-gray-800 hover:text-blue-700 hover:border-blue-300 transition-all duration-300"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                  <Globe className="h-4 w-4" />
                </div>
                <span className="text-base font-medium">Quick Links</span>
              </div>
              {isQuickLinksOpen ? (
                <ChevronUp className="h-4 w-4 text-gray-400" />
              ) : (
                <ChevronDown className="h-4 w-4 text-gray-400" />
              )}
            </button>
            
            {/* Quick Links Grid - Compact and Scrollable */}
            <div className={`mt-2 transition-all duration-300 ${
              isQuickLinksOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
            }`}>
              <div className="bg-gradient-to-br from-white/95 to-blue-50/95 rounded-xl border border-blue-200 p-3 max-h-48 overflow-y-auto">
                <div className="grid grid-cols-3 gap-1.5">
                  {quickLinks.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex flex-col items-center justify-center p-2 rounded-lg transition-all duration-200 text-center ${
                        location.pathname === item.path
                          ? `${item.bg} ${item.color} font-medium border border-blue-300`
                          : 'text-gray-800 hover:bg-white hover:shadow-xs border border-transparent hover:border-blue-200'
                      }`}
                    >
                      <div className={`p-1.5 rounded-md mb-1 ${item.bg} ${item.color}`}>
                        {item.icon}
                      </div>
                      <span className="text-xs font-medium leading-tight">{item.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Chat Button */}
          <div className="px-4 py-4">
            <button
              onClick={() => {
                handleOpenChat();
                setIsOpen(false);
              }}
              className="group w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-300 bg-gradient-to-r from-green-500 via-green-600 to-green-700 text-white hover:from-green-600 hover:via-green-700 hover:to-green-800 shadow-lg border border-green-600"
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div className="absolute -top-1 -right-1">
                    <div className="relative h-3 w-3 bg-white rounded-full border-2 border-green-600 animate-pulse"></div>
                  </div>
                </div>
                <div>
                  <div className="text-base font-medium">AI Assistant</div>
                  <div className="text-xs text-green-100 flex items-center space-x-1">
                    <div className="h-2 w-2 bg-white rounded-full animate-pulse"></div>
                    <span>Online - Click to chat</span>
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-white group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Contact Information - Only Call Us */}
          <div className="px-4 py-3">
            <div className="bg-gradient-to-br from-white/95 to-blue-50/95 rounded-xl p-4 border border-blue-200">
              <a
                href="tel:+254701766236"
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/70 hover:bg-white transition-colors group/contact border border-transparent hover:border-blue-200"
                onClick={() => setIsOpen(false)}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-blue-100/80">
                    <Phone className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">Call Us</div>
                    <div className="text-xs text-blue-600 font-medium">+254 701 766 236</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400 group-hover/contact:text-blue-500 transition-colors" />
              </a>
            </div>
          </div>
          
          {/* Close Menu Button at Bottom */}
          <div className="px-4 py-6">
            <button
              onClick={() => setIsOpen(false)}
              className="w-full py-3 px-4 text-center bg-gradient-to-br from-blue-50 to-white border border-blue-300 text-blue-700 font-medium rounded-xl hover:bg-blue-100 transition-colors"
            >
              Close Menu
            </button>
          </div>
        </div>
      </div>

      {/* Spacer for fixed navbar */}
      <div className={`transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}></div>
    </>
  );
};

export default Navbar;