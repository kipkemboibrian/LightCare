import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, MapPin, Clock, Users, 
  Heart, Ticket, Star, Sparkles, Award, Globe, 
  ArrowRight, Bookmark, Share2, Search, Filter,
  Download, Printer, Copy, ExternalLink, Award as Trophy,
  ChevronDown, ChevronUp, Bell, CheckCircle, XCircle,
  Play, Camera, Video, Mic, Music, Coffee, Gift
} from 'lucide-react';

const Events = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'upcoming', 'past'
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: 'all',
    type: 'all',
    dateRange: 'all'
  });
  const [registeredEvents, setRegisteredEvents] = useState([1, 3]);

  // ==================== ADMIN SECTION: MANUAL EVENT DATA ENTRY ====================
  // ==================== ADMINS: EDIT BELOW ARRAYS TO ADD/UPDATE EVENTS ====================

  // PAST EVENTS ARRAY (Admins: Add new past events here)
  const pastEvents = [
    {
      id: 3,
      title: 'Community Clean-Up Drive',
      date: 'October 5, 2024',
      time: '8:00 AM - 12:00 PM',
      endDate: 'October 5, 2024',
      location: 'Central Park & Surrounding Areas',
      virtualLink: null,
      description: 'Join hands with community members for a city-wide clean-up drive. Make our city cleaner and greener!',
      category: 'community',
      type: 'in-person',
      status: 'past',
      image: 'https://i.postimg.cc/SKqLgjys/spring.png',
      tickets: {
        regular: 0,
        vip: 0,
        remaining: 0
      },
      speakers: ['Community Leaders'],
      attendees: 150,
      registrationLink: null,
      tags: ['Environment', 'Community', 'Volunteer'],
      impact: {
        bagsCollected: 350,
        participants: 150,
        areaCleaned: '5 acres',
        highlights: [
          'Cleaned Central Park and surrounding neighborhoods',
          'Proper waste segregation and recycling',
          'Community awareness session on waste management'
        ]
      }
    },
    {
      id: 7,
      title: 'Annual Health & Wellness Fair 2023',
      date: 'September 15, 2023',
      time: '9:00 AM - 4:00 PM',
      endDate: 'September 15, 2023',
      location: 'Community Health Center',
      virtualLink: null,
      description: 'Free health checkups, wellness workshops, and nutrition counseling for the community.',
      category: 'health',
      type: 'in-person',
      status: 'past',
      image: 'https://i.postimg.cc/SKqLgjys/spring.png',
      tickets: {
        regular: 0,
        vip: 0,
        remaining: 0
      },
      speakers: ['Dr. Sarah Miller', 'Nutrition Experts'],
      attendees: 300,
      registrationLink: null,
      tags: ['Health', 'Wellness', 'Community'],
      impact: {
        freeCheckups: 275,
        workshopsConducted: 8,
        participants: 300,
        highlights: [
          'Free blood pressure and sugar testing',
          'Nutrition and diet counseling sessions',
          'Mental health awareness workshop'
        ]
      }
    },
    // Add more past events below this line
    // Template for adding new past event:
    /*
    {
      id: [NEXT_ID],
      title: 'Event Title',
      date: 'Month Day, Year',
      time: 'Start Time - End Time',
      endDate: 'Month Day, Year',
      location: 'Event Location',
      virtualLink: null,
      description: 'Event description here',
      category: 'category', // community, health, education, environment
      type: 'in-person', // in-person, virtual, hybrid
      status: 'past',
      image: 'image_url',
      tickets: { regular: 0, vip: 0, remaining: 0 },
      speakers: ['Speaker 1', 'Speaker 2'],
      attendees: 100,
      registrationLink: null,
      tags: ['Tag1', 'Tag2'],
      impact: {
        metric1: value,
        metric2: value,
        highlights: ['Highlight 1', 'Highlight 2']
      }
    },
    */
  ];

  // UPCOMING EVENTS ARRAY (Admins: Add new upcoming events here)
  const upcomingEvents = [
    {
      id: 101,
      title: 'Spring Festival 2024',
      date: 'April 20, 2024',
      time: '10:00 AM - 6:00 PM',
      endDate: 'April 20, 2024',
      location: 'City Park Main Grounds',
      virtualLink: null,
      description: 'Celebrate spring with cultural performances, food stalls, games, and community activities for all ages.',
      category: 'community',
      type: 'in-person',
      status: 'upcoming',
      image: 'https://i.postimg.cc/SKqLgjys/spring.png',
      tickets: {
        regular: 500,
        vip: 100,
        remaining: 420
      },
      speakers: ['Cultural Performers', 'Community Artists'],
      expectedAttendees: 1000,
      registrationLink: 'https://forms.gle/example',
      registrationDeadline: 'April 18, 2024',
      tags: ['Festival', 'Culture', 'Family'],
      agenda: [
        '10:00 AM - Opening Ceremony',
        '11:00 AM - Cultural Performances',
        '1:00 PM - Community Lunch',
        '3:00 PM - Art & Craft Workshops',
        '5:00 PM - Closing Concert'
      ],
      requirements: ['Register online', 'Bring family & friends', 'Dress comfortably']
    },
    {
      id: 102,
      title: 'Digital Literacy Workshop',
      date: 'May 5, 2024',
      time: '2:00 PM - 5:00 PM',
      endDate: 'May 5, 2024',
      location: 'Community Tech Center',
      virtualLink: 'https://zoom.us/digital-literacy',
      description: 'Learn essential digital skills for the modern world. Perfect for beginners and seniors.',
      category: 'education',
      type: 'hybrid',
      status: 'upcoming',
      image: 'https://i.postimg.cc/bN3FJw6N/digital-workshop.jpg',
      tickets: {
        regular: 50,
        vip: 0,
        remaining: 32
      },
      speakers: ['Tech Experts', 'Senior Volunteers'],
      expectedAttendees: 80,
      registrationLink: 'https://forms.gle/digital-workshop',
      registrationDeadline: 'May 3, 2024',
      tags: ['Education', 'Technology', 'Workshop'],
      agenda: [
        '2:00 PM - Introduction to Digital World',
        '2:30 PM - Internet Safety & Security',
        '3:30 PM - Using Smartphones & Apps',
        '4:30 PM - Q&A Session'
      ],
      requirements: ['Basic smartphone knowledge', 'Register in advance', 'Optional: Bring your device']
    },
    {
      id: 103,
      title: 'Charity Marathon 2024',
      date: 'June 15, 2024',
      time: '7:00 AM - 12:00 PM',
      endDate: 'June 15, 2024',
      location: 'Riverside Park Trail',
      virtualLink: null,
      description: 'Run for a cause! Join our annual charity marathon to raise funds for underprivileged children education.',
      category: 'community',
      type: 'in-person',
      status: 'upcoming',
      image: 'https://i.postimg.cc/SRjZJbLv/marathon.jpg',
      tickets: {
        regular: 200,
        vip: 50,
        remaining: 120
      },
      speakers: ['Athletes', 'Health Experts'],
      expectedAttendees: 300,
      registrationLink: 'https://forms.gle/charity-marathon',
      registrationDeadline: 'June 10, 2024',
      tags: ['Sports', 'Charity', 'Health'],
      agenda: [
        '7:00 AM - Registration & Warm-up',
        '8:00 AM - 5K Race Start',
        '9:00 AM - 10K Race Start',
        '10:30 AM - Fun Run for Families',
        '11:30 AM - Award Ceremony'
      ],
      requirements: ['Medical clearance', 'Comfortable running shoes', 'Register with donation']
    },
    {
      id: 104,
      title: 'Environmental Sustainability Summit',
      date: 'July 10-12, 2024',
      time: '9:00 AM - 5:00 PM Daily',
      endDate: 'July 12, 2024',
      location: 'Convention Center & Online',
      virtualLink: 'https://zoom.us/sustainability-summit',
      description: 'Three-day summit bringing together experts, activists, and community leaders to discuss sustainable solutions.',
      category: 'environment',
      type: 'hybrid',
      status: 'upcoming',
      image: 'https://i.postimg.cc/SKqLgjys/spring.png',
      tickets: {
        regular: 150,
        vip: 75,
        remaining: 89
      },
      speakers: ['Environmental Scientists', 'Policy Makers', 'Climate Activists'],
      expectedAttendees: 300,
      registrationLink: 'https://forms.gle/sustainability-summit',
      registrationDeadline: 'July 5, 2024',
      tags: ['Environment', 'Summit', 'Sustainability'],
      agenda: [
        'Day 1: Climate Change & Policy',
        'Day 2: Green Technology',
        'Day 3: Community Action Plans'
      ],
      requirements: ['Register for specific days', 'Business/student discounts available', 'Virtual attendance option']
    },
    // Add more upcoming events below this line
    // Template for adding new upcoming event:
    /*
    {
      id: [NEXT_ID],
      title: 'Event Title',
      date: 'Month Day, Year',
      time: 'Start Time - End Time',
      endDate: 'Month Day, Year',
      location: 'Event Location',
      virtualLink: 'zoom_link_or_null',
      description: 'Event description here',
      category: 'category', // community, health, education, environment
      type: 'type', // in-person, virtual, hybrid
      status: 'upcoming',
      image: 'image_url',
      tickets: { regular: 100, vip: 20, remaining: 80 },
      speakers: ['Speaker 1', 'Speaker 2'],
      expectedAttendees: 150,
      registrationLink: 'registration_form_link',
      registrationDeadline: 'Deadline Date',
      tags: ['Tag1', 'Tag2'],
      agenda: ['Time - Activity', 'Time - Activity'],
      requirements: ['Req 1', 'Req 2']
    },
    */
  ];

  // ==================== END ADMIN SECTION ====================

  const allEvents = [...pastEvents, ...upcomingEvents];

  // Filter events based on active tab and search
  const filteredEvents = allEvents.filter(event => {
    if (activeTab === 'upcoming' && event.status !== 'upcoming') return false;
    if (activeTab === 'past' && event.status !== 'past') return false;
    
    if (searchQuery) {
      return (
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        event.speakers.some(speaker => speaker.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    if (filters.category !== 'all' && event.category !== filters.category) return false;
    if (filters.type !== 'all' && event.type !== filters.type) return false;
    
    return true;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getMonthName = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('default', { month: 'short' });
  };

  const getDayNumber = (dateString) => {
    const date = new Date(dateString);
    return date.getDate();
  };

  const isEventUpcoming = (event) => {
    const eventDate = new Date(event.date);
    const today = new Date();
    return eventDate >= today;
  };

  const handleRegister = (eventId) => {
    if (registeredEvents.includes(eventId)) {
      setRegisteredEvents(registeredEvents.filter(id => id !== eventId));
    } else {
      setRegisteredEvents([...registeredEvents, eventId]);
    }
  };

  const handleShare = (event) => {
    const shareData = {
      title: event.title,
      text: event.description,
      url: window.location.href,
    };
    
    if (navigator.share) {
      navigator.share(shareData);
    } else {
      navigator.clipboard.writeText(shareData.url);
      alert('Event link copied to clipboard!');
    }
  };

  const EventCard = ({ event }) => {
    const isUpcoming = event.status === 'upcoming';
    const isRegistered = registeredEvents.includes(event.id);

    return (
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 group">
        {/* Event Status Badge */}
        <div className={`absolute top-4 left-4 z-10 px-4 py-2 rounded-full text-sm font-bold ${isUpcoming ? 'bg-green-500 text-white' : 'bg-blue-600 text-white'}`}>
          {isUpcoming ? 'UPCOMING' : 'PAST EVENT'}
        </div>

        {/* Quick Stats */}
        <div className="absolute top-4 right-4 z-10 flex items-center space-x-2">
          {isUpcoming ? (
            <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
              <Ticket className="h-4 w-4 inline mr-1" />
              {event.tickets.remaining} left
            </div>
          ) : (
            <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
              <Users className="h-4 w-4 inline mr-1" />
              {event.attendees} attended
            </div>
          )}
        </div>

        {/* Event Image */}
        <div className="relative h-56 md:h-64 w-full">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          
          {/* Date Overlay */}
          <div className="absolute bottom-4 left-4 bg-white rounded-xl p-3 text-center shadow-lg">
            <div className="text-xs font-bold text-gray-500 uppercase">{getMonthName(event.date)}</div>
            <div className="text-2xl font-bold text-gray-900">{getDayNumber(event.date)}</div>
          </div>
        </div>

        {/* Event Content */}
        <div className="p-6">
          {/* Category & Type */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                event.category === 'community' ? 'bg-blue-100 text-blue-600' :
                event.category === 'health' ? 'bg-red-100 text-red-600' :
                event.category === 'education' ? 'bg-purple-100 text-purple-600' :
                'bg-green-100 text-green-600'
              }`}>
                {event.category}
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                {event.type}
              </span>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
            {event.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 mb-4 line-clamp-3">
            {event.description}
          </p>

          {/* Details */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center text-gray-700">
              <Calendar className="h-4 w-4 text-blue-500 mr-2 flex-shrink-0" />
              <span className="text-sm">{formatDate(event.date)}</span>
            </div>
            <div className="flex items-center text-gray-700">
              <Clock className="h-4 w-4 text-blue-500 mr-2 flex-shrink-0" />
              <span className="text-sm">{event.time}</span>
            </div>
            <div className="flex items-center text-gray-700">
              <MapPin className="h-4 w-4 text-blue-500 mr-2 flex-shrink-0" />
              <span className="text-sm">{event.location}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {event.tags.slice(0, 3).map((tag, index) => (
              <span 
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            {isUpcoming ? (
              <>
                <button
                  onClick={() => handleRegister(event.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    isRegistered
                      ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800'
                  }`}
                >
                  {isRegistered ? (
                    <>
                      <CheckCircle className="h-4 w-4 inline mr-2" />
                      Registered
                    </>
                  ) : (
                    'Register Now'
                  )}
                </button>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleShare(event)}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Share2 className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Bookmark className="h-5 w-5" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to={`/events/${event.id}`}
                  className="text-blue-600 hover:text-blue-700 font-medium flex items-center group/link"
                >
                  View Details
                  <ArrowRight className="h-4 w-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
                </Link>
                <div className="text-sm text-gray-500">
                  Completed successfully
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 py-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 right-0 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center space-x-3 mb-8">
              <div className="p-4 bg-gradient-to-r from-amber-500 to-orange-400 rounded-full shadow-2xl">
                <Calendar className="h-10 w-10 text-white animate-pulse" />
              </div>
              <div className="p-4 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full shadow-2xl">
                <Heart className="h-10 w-10 text-white" />
              </div>
              <div className="p-4 bg-gradient-to-r from-purple-500 to-pink-400 rounded-full shadow-2xl">
                <Users className="h-10 w-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              LightCare <span className="text-amber-300">Events</span>
            </h1>
            
            <p className="text-2xl text-blue-200 max-w-3xl mx-auto leading-relaxed mb-10">
              Join our community events, workshops, and activities. Make memories, create impact, and be part of something bigger.
            </p>

            {/* Event Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{allEvents.length}</div>
                <div className="text-blue-200 font-medium">Total Events</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{upcomingEvents.length}</div>
                <div className="text-green-200 font-medium">Upcoming</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {allEvents.reduce((sum, event) => sum + (event.attendees || event.expectedAttendees || 0), 0).toLocaleString()}+
                </div>
                <div className="text-amber-200 font-medium">Participants</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{pastEvents.length}</div>
                <div className="text-purple-200 font-medium">Past Events</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#upcoming" 
                onClick={() => setActiveTab('upcoming')}
                className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center group"
              >
                <Ticket className="h-6 w-6 mr-3" />
                View Upcoming Events
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link 
                to="/donate"
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center group"
              >
                <Heart className="h-6 w-6 mr-3" />
                Support Our Events
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="py-8 bg-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Search Bar */}
            <div className="w-full lg:w-2/5">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search events by name, category, or speaker..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                />
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex items-center space-x-2 bg-gray-100 p-1 rounded-xl">
              {[
                { id: 'all', label: 'All Events', count: allEvents.length },
                { id: 'upcoming', label: 'Upcoming', count: upcomingEvents.length },
                { id: 'past', label: 'Past Events', count: pastEvents.length }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-white shadow-lg text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="ml-2 px-2 py-1 bg-gray-200 text-gray-700 rounded-full text-xs">
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center px-6 py-3 bg-blue-50 text-blue-600 rounded-xl font-medium hover:bg-blue-100 transition-colors"
            >
              <Filter className="h-5 w-5 mr-2" />
              Filters
              {showFilters ? (
                <ChevronUp className="h-5 w-5 ml-2" />
              ) : (
                <ChevronDown className="h-5 w-5 ml-2" />
              )}
            </button>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="mt-6 p-6 bg-gray-50 rounded-2xl border border-gray-200 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={filters.category}
                    onChange={(e) => setFilters({...filters, category: e.target.value})}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">All Categories</option>
                    <option value="community">Community</option>
                    <option value="health">Health & Wellness</option>
                    <option value="education">Education</option>
                    <option value="environment">Environment</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Event Type</label>
                  <select
                    value={filters.type}
                    onChange={(e) => setFilters({...filters, type: e.target.value})}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">All Types</option>
                    <option value="in-person">In-Person</option>
                    <option value="virtual">Virtual</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
                  <select
                    value={filters.dateRange}
                    onChange={(e) => setFilters({...filters, dateRange: e.target.value})}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">All Dates</option>
                    <option value="this-month">This Month</option>
                    <option value="next-3-months">Next 3 Months</option>
                    <option value="past-6-months">Past 6 Months</option>
                  </select>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => setFilters({ category: 'all', type: 'all', dateRange: 'all' })}
                  className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Events Grid */}
      <section id="upcoming" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  {activeTab === 'upcoming' ? 'Upcoming Events' : 
                   activeTab === 'past' ? 'Past Events' : 'All Events'}
                </h2>
                <p className="text-gray-600 mt-2">
                  {filteredEvents.length} events found
                  {searchQuery && ` for "${searchQuery}"`}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <button className="flex items-center text-gray-600 hover:text-gray-900">
                  <Download className="h-5 w-5 mr-2" />
                  Export List
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-4 mb-8">
              {activeTab === 'all' || activeTab === 'upcoming' ? (
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100 rounded-xl p-4">
                  <div className="text-2xl font-bold text-green-700 mb-1">{upcomingEvents.length}</div>
                  <div className="text-green-600 font-medium">Upcoming Events</div>
                </div>
              ) : null}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 rounded-xl p-4">
                <div className="text-2xl font-bold text-blue-700 mb-1">
                  {filteredEvents.filter(e => e.type === 'in-person').length}
                </div>
                <div className="text-blue-600 font-medium">In-Person Events</div>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100 rounded-xl p-4">
                <div className="text-2xl font-bold text-purple-700 mb-1">
                  {filteredEvents.filter(e => e.type === 'virtual' || e.type === 'hybrid').length}
                </div>
                <div className="text-purple-600 font-medium">Virtual/Hybrid</div>
              </div>
            </div>
          </div>

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl shadow-xl p-16 text-center">
              <div className="inline-flex items-center justify-center p-6 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full mb-6">
                <Calendar className="h-16 w-16 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Events Found</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                {searchQuery 
                  ? `No events match your search for "${searchQuery}". Try different keywords or clear your search.`
                  : activeTab === 'upcoming' 
                    ? 'No upcoming events scheduled at the moment. Check back soon!'
                    : 'No past events available at the moment.'
                }
              </p>
              <div className="space-x-4">
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setFilters({ category: 'all', type: 'all', dateRange: 'all' });
                    setActiveTab('all');
                  }}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
                >
                  View All Events
                </button>
                {activeTab === 'upcoming' && (
                  <Link
                    to="/volunteer"
                    className="inline-block bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:from-green-700 hover:to-emerald-700 transition-all duration-300"
                  >
                    Become a Volunteer
                  </Link>
                )}
              </div>
            </div>
          )}

          {/* Admin Info Box */}
          <div className="mt-16 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-8">
            <div className="flex items-center mb-6">
              <div className="p-3 bg-gradient-to-r from-amber-400 to-orange-400 rounded-xl mr-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Admin Information</h3>
                <p className="text-gray-600">For adding or updating events</p>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                  <Bell className="h-5 w-5 text-blue-600 mr-2" />
                  To Add New Events:
                </h4>
                <ol className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">1</span>
                    Navigate to the Events component file
                  </li>
                  <li className="flex items-start">
                    <span className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">2</span>
                    Find the "UPCOMING EVENTS ARRAY" section
                  </li>
                  <li className="flex items-start">
                    <span className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">3</span>
                    Add new event object following the template
                  </li>
                  <li className="flex items-start">
                    <span className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">4</span>
                    Deploy the updated application
                  </li>
                </ol>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                  <Sparkles className="h-5 w-5 text-green-600 mr-2" />
                  Quick Stats:
                </h4>
                <ul className="space-y-4">
                  <li className="flex justify-between items-center">
                    <span className="text-gray-700">Total Events:</span>
                    <span className="font-bold text-gray-900">{allEvents.length}</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-gray-700">Upcoming:</span>
                    <span className="font-bold text-green-600">{upcomingEvents.length}</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-gray-700">Past:</span>
                    <span className="font-bold text-blue-600">{pastEvents.length}</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="text-gray-700">Recent Update:</span>
                    <span className="text-sm text-gray-500">Always up-to-date</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Upcoming Event */}
      {upcomingEvents.length > 0 && (
        <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-3xl overflow-hidden shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Event Info */}
                <div className="p-10 lg:p-12">
                  <div className="inline-flex items-center space-x-2 mb-6">
                    <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
                      <Star className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-white font-bold tracking-wider">FEATURED EVENT</span>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    {upcomingEvents[0].title}
                  </h2>
                  
                  <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                    {upcomingEvents[0].description}
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center text-white">
                      <Calendar className="h-5 w-5 mr-3 text-amber-300" />
                      <span>{formatDate(upcomingEvents[0].date)}</span>
                    </div>
                    <div className="flex items-center text-white">
                      <Clock className="h-5 w-5 mr-3 text-amber-300" />
                      <span>{upcomingEvents[0].time}</span>
                    </div>
                    <div className="flex items-center text-white">
                      <MapPin className="h-5 w-5 mr-3 text-amber-300" />
                      <span>{upcomingEvents[0].location}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => handleRegister(upcomingEvents[0].id)}
                      className={`px-8 py-4 rounded-xl font-bold transition-all duration-300 ${
                        registeredEvents.includes(upcomingEvents[0].id)
                          ? 'bg-white text-blue-600 hover:bg-gray-100'
                          : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-2xl hover:scale-105'
                      }`}
                    >
                      {registeredEvents.includes(upcomingEvents[0].id) ? (
                        <>
                          <CheckCircle className="h-5 w-5 inline mr-2" />
                          Already Registered
                        </>
                      ) : (
                        'Register Now'
                      )}
                    </button>
                    <button className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white rounded-xl font-bold hover:bg-white/20 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
                
                {/* Event Image */}
                <div className="relative h-64 lg:h-auto">
                  <img
                    src={upcomingEvents[0].image}
                    alt={upcomingEvents[0].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-blue-600/50 to-transparent lg:hidden"></div>
                  <div className="absolute bottom-6 left-6 lg:hidden">
                    <div className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-bold">
                      <Ticket className="h-4 w-4 inline mr-2" />
                      {upcomingEvents[0].tickets.remaining} spots left
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Event Types Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Types of Events We Host
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From community gatherings to educational workshops, we offer diverse events for everyone
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Community Gatherings',
                description: 'Festivals, clean-ups, and social events that bring people together',
                icon: <Users className="h-8 w-8" />,
                color: 'from-blue-500 to-blue-600',
                count: allEvents.filter(e => e.category === 'community').length
              },
              {
                title: 'Health & Wellness',
                description: 'Medical camps, fitness sessions, and mental health workshops',
                icon: <Heart className="h-8 w-8" />,
                color: 'from-green-500 to-emerald-600',
                count: allEvents.filter(e => e.category === 'health').length
              },
              {
                title: 'Educational Workshops',
                description: 'Skill development, digital literacy, and learning sessions',
                icon: <Award className="h-8 w-8" />,
                color: 'from-purple-500 to-purple-600',
                count: allEvents.filter(e => e.category === 'education').length
              },
              {
                title: 'Environmental',
                description: 'Sustainability talks, tree planting, and conservation activities',
                icon: <Globe className="h-8 w-8" />,
                color: 'from-amber-500 to-orange-600',
                count: allEvents.filter(e => e.category === 'environment').length
              }
            ].map((type, index) => (
              <div key={index} className="group bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                <div className={`inline-flex p-4 bg-gradient-to-r ${type.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {type.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{type.title}</h3>
                <p className="text-gray-600 mb-4">{type.description}</p>
                <div className="text-2xl font-bold bg-gradient-to-r bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-900">
                  {type.count} Events
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative mb-12">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-amber-400 rounded-full blur-3xl opacity-30"></div>
            <div className="relative bg-white rounded-3xl p-12 shadow-2xl">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Ready to Join Our Next Event?
              </h2>
              
              <p className="text-xl text-gray-700 mb-10 leading-relaxed">
                Whether you want to attend, volunteer, or sponsor an event, we have opportunities for everyone to get involved.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button
                  onClick={() => setActiveTab('upcoming')}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-10 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center group"
                >
                  <Calendar className="h-6 w-6 mr-3" />
                  View All Upcoming Events
                  <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-2 transition-transform" />
                </button>
                
                <Link
                  to="/contact"
                  className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-10 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center group"
                >
                  <Heart className="h-6 w-6 mr-3" />
                  Sponsor an Event
                  <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
              
              <div className="mt-10 pt-10 border-t border-gray-200">
                <p className="text-gray-600">
                  Need help finding the right event? <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">Contact our event coordinator</a>
                </p>
              </div>
            </div>
          </div>
          
          {/* Admin Reminder */}
          <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-8 text-left">
            <div className="flex items-center mb-6">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl mr-4">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">For Administrators</h3>
                <p className="text-gray-400">Quick reference for event management</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300">
              <div>
                <h4 className="font-bold text-white mb-3">📝 To Add Events:</h4>
                <ul className="space-y-2 text-sm">
                  <li>1. Edit the upcomingEvents array in the code</li>
                  <li>2. Follow the template provided</li>
                  <li>3. Deploy updated application</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white mb-3">🔄 Current Status:</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Upcoming Events: {upcomingEvents.length}</li>
                  <li>• Past Events: {pastEvents.length}</li>
                  <li>• Last Updated: Always current</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;