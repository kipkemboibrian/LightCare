import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, MapPin, Clock, Users, 
  Heart, Ticket, Star, Sparkles, Award, Globe, 
  ArrowRight, Bookmark, Share2, Search, Filter,
  Download, Printer, Copy, ExternalLink, Award as Trophy,
  ChevronDown, ChevronUp, Bell, CheckCircle, XCircle,
  Play, Camera, Video, Mic, Music, Coffee, Gift, Crown,
  Users as Team, Target, Briefcase, TrendingUp
} from 'lucide-react';

const Events = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: 'all',
    type: 'all',
    dateRange: 'all'
  });
  const [registeredEvents, setRegisteredEvents] = useState([101, 102]);

  // ==================== ADMIN SECTION: LEADERSHIP EVENTS ====================
  // ==================== 8 TOTAL EVENTS - 4 UPCOMING, 4 PAST ====================

  // PAST EVENTS ARRAY (6 events total)
  const pastEvents = [
    {
      id: 1,
      title: 'Children\'s Home Visitation',
      date: 'June 10, 2024',
      time: '9:00 AM - 2:00 PM',
      endDate: 'June 10, 2024',
      location: 'Sunrise Children\'s Home',
      virtualLink: null,
      description: 'Leadership team visited Sunrise Children\'s Home for a day of connection, storytelling, and gift distribution. Board members spent quality time with children, sharing experiences and inspiring young minds.',
      category: 'community',
      type: 'in-person',
      status: 'past',
      image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800',
      speakers: ['Leadership Team', 'Board Members'],
      attendees: 28,
      registrationLink: null,
      tags: ['Children', 'Community Outreach', 'Leadership'],
      impact: {
        childrenReached: 85,
        volunteers: 28,
        giftsDistributed: 120,
        highlights: [
          'Interactive storytelling session with 85 children',
          'Distribution of school supplies and gifts',
          'Career guidance talk by leadership team'
        ]
      }
    },
    {
      id: 2,
      title: 'Annual General Meeting 2024',
      date: 'December 5, 2024',
      time: '10:00 AM - 4:00 PM',
      endDate: 'December 5, 2024',
      location: 'Grand Convention Center',
      virtualLink: 'https://zoom.us/agm-2024',
      description: 'Annual General Meeting bringing together leadership, stakeholders, and partners to review 2024 achievements and chart the roadmap for 2025.',
      category: 'community',
      type: 'hybrid',
      status: 'past',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800',
      speakers: ['Board of Directors', 'Executive Leadership'],
      attendees: 156,
      registrationLink: null,
      tags: ['Leadership', 'Strategy', 'Annual Review'],
      impact: {
        attendees: 156,
        resolutionsPassed: 8,
        strategicGoals: 12,
        highlights: [
          'Presented annual impact report with 45% growth',
          'Elected 3 new board members',
          'Approved 2025 strategic initiatives'
        ]
      }
    },
    {
      id: 3,
      title: 'Environment Conservation Workshop',
      date: 'June 25, 2024',
      time: '8:00 AM - 1:00 PM',
      endDate: 'June 25, 2024',
      location: 'Green Valley Park',
      virtualLink: null,
      description: 'Leadership-led environmental conservation workshop focusing on sustainable practices and community action.',
      category: 'environment',
      type: 'in-person',
      status: 'past',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800',
      speakers: ['Environmental Committee', 'Sustainability Experts'],
      attendees: 45,
      registrationLink: null,
      tags: ['Environment', 'Sustainability', 'Workshop'],
      impact: {
        treesPlanted: 150,
        participants: 45,
        areaRestored: '3 acres',
        highlights: [
          'Planted 150 native trees',
          'Riverbank cleanup initiative',
          'Sustainability pledge signed by 45 leaders'
        ]
      }
    },
    {
      id: 4,
      title: 'Team Retreat 2024',
      date: 'August 15-17, 2024',
      time: '9:00 AM - 6:00 PM Daily',
      endDate: 'August 17, 2024',
      location: 'Mountain View Resort',
      virtualLink: null,
      description: 'Annual leadership retreat focused on team bonding, strategic planning, and professional development.',
      category: 'community',
      type: 'in-person',
      status: 'past',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
      speakers: ['Leadership Coaches', 'Executive Team'],
      attendees: 32,
      registrationLink: null,
      tags: ['Team Building', 'Leadership', 'Retreat'],
      impact: {
        participants: 32,
        workshopsConducted: 6,
        actionItems: 25,
        highlights: [
          'Strengthened cross-departmental collaboration',
          'Developed 2025 innovation roadmap',
          'Team building activities with 100% participation'
        ]
      }
    }
  ];

  // UPCOMING EVENTS ARRAY (4 events total - April, May, June, Dec)
  const upcomingEvents = [
    {
      id: 101,
      title: 'Elderly Visitation Program',
      date: 'April 15, 2025',
      time: '10:00 AM - 3:00 PM',
      endDate: 'April 15, 2025',
      location: 'Golden Years Senior Center',
      virtualLink: null,
      description: 'Leadership team visits Golden Years Senior Center for a day of companionship, storytelling, and intergenerational connection. Join us in bringing joy and warmth to our elderly community members.',
      category: 'community',
      type: 'in-person',
      status: 'upcoming',
      image: 'https://images.unsplash.com/photo-1576765975321-ef95ef12c475?w=800',
      tickets: {
        regular: 25,
        vip: 10,
        remaining: 18
      },
      speakers: ['Leadership Team', 'Elderly Care Specialists'],
      expectedAttendees: 35,
      registrationLink: 'https://forms.gle/elderly-visitation',
      registrationDeadline: 'April 10, 2025',
      tags: ['Elderly Care', 'Community', 'Visitation'],
      agenda: [
        '10:00 AM - Welcome & Introductions',
        '10:30 AM - Storytelling Circle',
        '12:00 PM - Community Lunch',
        '1:30 PM - Activities & Games',
        '2:30 PM - Gift Distribution'
      ],
      requirements: ['Background check required', 'Bring a smile', 'Comfortable attire']
    },
    {
      id: 102,
      title: 'Students Mentorship Program',
      date: 'May 20, 2025',
      time: '9:00 AM - 4:00 PM',
      endDate: 'May 20, 2025',
      location: 'City University Auditorium',
      virtualLink: 'https://zoom.us/mentorship',
      description: 'One-day intensive mentorship program connecting students with industry leaders and executives. Career guidance, networking, and professional development workshops.',
      category: 'education',
      type: 'hybrid',
      status: 'upcoming',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800',
      tickets: {
        regular: 100,
        vip: 25,
        remaining: 67
      },
      speakers: ['CEO & Founders', 'Industry Leaders', 'HR Directors'],
      expectedAttendees: 125,
      registrationLink: 'https://forms.gle/mentorship-program',
      registrationDeadline: 'May 15, 2025',
      tags: ['Mentorship', 'Education', 'Youth'],
      agenda: [
        '9:00 AM - Keynote: Leadership Journey',
        '10:30 AM - Breakout Mentorship Sessions',
        '12:30 PM - Networking Lunch',
        '2:00 PM - Resume Workshop',
        '3:00 PM - Mock Interviews'
      ],
      requirements: ['Register online', 'Prepare your resume', 'Bring questions']
    },
    {
      id: 103,
      title: 'Environment Conservation Initiative',
      date: 'June 8, 2025',
      time: '7:30 AM - 12:30 PM',
      endDate: 'June 8, 2025',
      location: 'Riverside Conservation Area',
      virtualLink: null,
      description: 'Leadership-led environmental conservation day. Tree planting, river cleanup, and sustainability workshops with local community members.',
      category: 'environment',
      type: 'in-person',
      status: 'upcoming',
      image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
      tickets: {
        regular: 75,
        vip: 15,
        remaining: 42
      },
      speakers: ['Environmental Scientists', 'Conservation Leaders'],
      expectedAttendees: 90,
      registrationLink: 'https://forms.gle/conservation-2025',
      registrationDeadline: 'June 5, 2025',
      tags: ['Environment', 'Conservation', 'Sustainability'],
      agenda: [
        '7:30 AM - Registration & Briefing',
        '8:00 AM - Tree Planting Session',
        '10:00 AM - River Cleanup',
        '11:30 AM - Sustainability Workshop',
        '12:00 PM - Recognition & Lunch'
      ],
      requirements: ['Outdoor attire', 'Sun protection', 'Bring water bottle']
    },
    {
      id: 104,
      title: 'Annual General Meeting 2025',
      date: 'December 10, 2025',
      time: '10:00 AM - 5:00 PM',
      endDate: 'December 10, 2025',
      location: 'City Convention Center & Virtual',
      virtualLink: 'https://zoom.us/agm-2025',
      description: 'Annual General Meeting of LightCare leadership. Review of 2025 achievements, strategic planning for 2026, and board elections.',
      category: 'community',
      type: 'hybrid',
      status: 'upcoming',
      image: 'https://images.unsplash.com/photo-1431540015161-0bf86838fb31?w=800',
      tickets: {
        regular: 200,
        vip: 50,
        remaining: 185
      },
      speakers: ['Board of Directors', 'Executive Leadership', 'Keynote Speakers'],
      expectedAttendees: 250,
      registrationLink: 'https://forms.gle/agm-2025',
      registrationDeadline: 'December 5, 2025',
      tags: ['Leadership', 'Strategy', 'Annual Meeting'],
      agenda: [
        '10:00 AM - Welcome & Opening Remarks',
        '10:30 AM - Annual Report Presentation',
        '11:30 AM - Financial Review',
        '1:00 PM - Networking Lunch',
        '2:00 PM - Strategic Planning Session',
        '3:30 PM - Board Elections',
        '4:30 PM - Closing Ceremony'
      ],
      requirements: ['Pre-registration required', 'Membership verification', 'Virtual option available']
    }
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
        <div className={`absolute top-4 left-4 z-10 px-4 py-2 rounded-full text-sm font-bold ${
          isUpcoming 
            ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white' 
            : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
        }`}>
          {isUpcoming ? 'UPCOMING' : 'PAST EVENT'}
        </div>

        {/* Quick Stats */}
        <div className="absolute top-4 right-4 z-10 flex items-center space-x-2">
          {isUpcoming ? (
            <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium shadow-lg">
              <Ticket className="h-4 w-4 inline mr-1 text-emerald-500" />
              {event.tickets.remaining} left
            </div>
          ) : (
            <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium shadow-lg">
              <Users className="h-4 w-4 inline mr-1 text-blue-500" />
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
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
          
          {/* Date Overlay */}
          <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 text-center shadow-2xl">
            <div className="text-xs font-bold text-gray-500 uppercase">{getMonthName(event.date)}</div>
            <div className="text-2xl font-bold text-gray-900">{getDayNumber(event.date)}</div>
          </div>

          {/* Leadership Badge */}
          <div className="absolute top-4 left-24 z-10 px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full text-xs font-bold flex items-center shadow-lg">
            <Crown className="h-3 w-3 mr-1" />
            LEADERSHIP EVENT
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
                      : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-xl'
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
                  View Impact Report
                  <ArrowRight className="h-4 w-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
                </Link>
                <div className="text-sm text-gray-500 font-medium">
                  ✓ Completed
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
      <section className="relative bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 py-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center space-x-4 mb-8">
              <div className="p-4 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full shadow-2xl">
                <Crown className="h-12 w-12 text-white" />
              </div>
              <div className="p-4 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full shadow-2xl">
                <Users className="h-12 w-12 text-white" />
              </div>
              <div className="p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-2xl">
                <Target className="h-12 w-12 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              LightCare <span className="text-amber-300">Leadership</span>
            </h1>
            
            <p className="text-2xl text-blue-200 max-w-3xl mx-auto leading-relaxed mb-10">
              Executive events, board meetings, and leadership initiatives driving positive change in our community.
            </p>

            {/* Event Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">8</div>
                <div className="text-blue-200 font-medium">Total Events</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">4</div>
                <div className="text-green-200 font-medium">Upcoming</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">100+</div>
                <div className="text-amber-200 font-medium">Participants</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">6</div>
                <div className="text-purple-200 font-medium">Past Events</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#upcoming" 
                onClick={() => setActiveTab('upcoming')}
                className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center group"
              >
                <Calendar className="h-6 w-6 mr-3" />
                View Leadership Events
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link 
                to="/leadership"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center group"
              >
                <Users className="h-6 w-6 mr-3" />
                Meet Our Leaders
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
                  placeholder="Search leadership events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                />
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex items-center space-x-2 bg-gray-100 p-1 rounded-xl">
              {[
                { id: 'all', label: 'All Events', count: 8 },
                { id: 'upcoming', label: 'Upcoming', count: 4 },
                { id: 'past', label: 'Past Events', count: 6 }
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={filters.category}
                    onChange={(e) => setFilters({...filters, category: e.target.value})}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">All Categories</option>
                    <option value="community">Community</option>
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
                  {activeTab === 'upcoming' ? 'Upcoming Leadership Events' : 
                   activeTab === 'past' ? 'Past Leadership Events' : 'All Leadership Events'}
                </h2>
                <p className="text-gray-600 mt-2">
                  {filteredEvents.length} events found
                  {searchQuery && ` for "${searchQuery}"`}
                </p>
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
                  ? `No leadership events match your search for "${searchQuery}".`
                  : 'No events available in this category.'
                }
              </p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setFilters({ category: 'all', type: 'all', dateRange: 'all' });
                  setActiveTab('all');
                }}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
              >
                View All Events
              </button>
            </div>
          )}

          {/* Leadership Gallery - 10 Images */}
          <div className="mt-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Leadership in Action</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="relative group overflow-hidden rounded-xl shadow-lg">
                <img src="https://images.unsplash.com/photo-1573497491765-dccce02f29df?w=400" alt="Leadership Meeting" className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2">
                  <span className="text-white text-xs font-medium">Board Meeting</span>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-xl shadow-lg">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400" alt="Team Retreat" className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2">
                  <span className="text-white text-xs font-medium">Team Retreat</span>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-xl shadow-lg">
                <img src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400" alt="Children's Home" className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2">
                  <span className="text-white text-xs font-medium">Children's Home</span>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-xl shadow-lg">
                <img src="https://images.unsplash.com/photo-1576765975321-ef95ef12c475?w=400" alt="Elderly Visitation" className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2">
                  <span className="text-white text-xs font-medium">Elderly Care</span>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-xl shadow-lg">
                <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400" alt="Mentorship" className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2">
                  <span className="text-white text-xs font-medium">Mentorship</span>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-xl shadow-lg">
                <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400" alt="Environment Conservation" className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2">
                  <span className="text-white text-xs font-medium">Conservation</span>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-xl shadow-lg">
                <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400" alt="Tree Planting" className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2">
                  <span className="text-white text-xs font-medium">Tree Planting</span>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-xl shadow-lg">
                <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400" alt="AGM" className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2">
                  <span className="text-white text-xs font-medium">AGM 2024</span>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-xl shadow-lg">
                <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400" alt="Strategic Planning" className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2">
                  <span className="text-white text-xs font-medium">Strategy</span>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-xl shadow-lg">
                <img src="https://images.unsplash.com/photo-1431540015161-0bf86838fb31?w=400" alt="Annual Meeting" className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2">
                  <span className="text-white text-xs font-medium">AGM 2025</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Upcoming Event - Elderly Visitation */}
      {upcomingEvents.length > 0 && (
        <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-800 rounded-3xl overflow-hidden shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Event Info */}
                <div className="p-10 lg:p-12">
                  <div className="inline-flex items-center space-x-2 mb-6">
                    <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
                      <Crown className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-white font-bold tracking-wider">FEATURED LEADERSHIP EVENT</span>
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
                  <div className="absolute inset-0 bg-gradient-to-l from-indigo-600/50 to-transparent lg:hidden"></div>
                  <div className="absolute bottom-6 left-6 lg:hidden">
                    <div className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-bold shadow-lg">
                      <Ticket className="h-4 w-4 inline mr-2 text-emerald-500" />
                      {upcomingEvents[0].tickets.remaining} spots left
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Event Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              2025 Leadership Calendar
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Key leadership events and initiatives scheduled for the year
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 text-center border border-amber-100">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">April</h3>
              <p className="text-gray-600">Elderly Visitation</p>
              <p className="text-sm text-gray-500 mt-2">Golden Years Center</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 text-center border border-blue-100">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">May</h3>
              <p className="text-gray-600">Students Mentorship</p>
              <p className="text-sm text-gray-500 mt-2">City University</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 text-center border border-green-100">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">June</h3>
              <p className="text-gray-600">Environment Conservation</p>
              <p className="text-sm text-gray-500 mt-2">Riverside Park</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 text-center border border-purple-100">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">December</h3>
              <p className="text-gray-600">Annual General Meeting</p>
              <p className="text-sm text-gray-500 mt-2">Convention Center</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Impact Stats */}
      <section className="py-16 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">6</div>
              <div className="text-amber-400 font-semibold text-lg">Past Leadership Events</div>
              <p className="text-gray-400 mt-2">Successfully executed with measurable impact</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">4</div>
              <div className="text-green-400 font-semibold text-lg">Upcoming Initiatives</div>
              <p className="text-gray-400 mt-2">Scheduled for 2025 leadership calendar</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">100+</div>
              <div className="text-blue-400 font-semibold text-lg">Leadership Participants</div>
              <p className="text-gray-400 mt-2">Board members, executives, and volunteers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-3xl opacity-30"></div>
            <div className="relative bg-white rounded-3xl p-12 shadow-2xl">
              <div className="inline-flex p-4 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl mb-6">
                <Crown className="h-12 w-12 text-white" />
              </div>
              
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Join LightsCare Leadership
              </h2>
              
              <p className="text-xl text-gray-700 mb-10 leading-relaxed">
                Be part of our leadership initiatives and help shape the future of community service.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button
                  onClick={() => setActiveTab('upcoming')}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center group"
                >
                  <Calendar className="h-6 w-6 mr-3" />
                  View Leadership Events
                  <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-2 transition-transform" />
                </button>
                
                <Link
                  to="/contact"
                  className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-10 py-4 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center group"
                >
                  <Users className="h-6 w-6 mr-3" />
                  Join Leadership
                  <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;