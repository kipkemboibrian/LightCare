import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, User, ArrowRight, Tag, Share2, 
  ChevronLeft, ChevronRight, Bookmark, Heart, 
  Clock, Eye, MessageCircle, TrendingUp, Sparkles,
  Filter, Search, X, BookOpen, FileText, PenTool, 
  Quote, Users, Award, Globe, Star, ThumbsUp,
  Facebook, Twitter, Linkedin, Instagram, Mail,
  Download, Printer, Copy, ExternalLink, Bell,
  Grid, List, MoreVertical, Target, Camera,
  Mic, Gift, MapPin, Ticket
} from 'lucide-react';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [savedPosts, setSavedPosts] = useState([1, 3, 5]);
  const [likedPosts, setLikedPosts] = useState([2, 4]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPost, setSelectedPost] = useState(null);
  const postsPerPage = 6;

  const categories = [
    { id: 'all', name: 'All Stories', count: 48, icon: <BookOpen className="h-4 w-4" /> },
    { id: 'stories', name: 'Impact Stories', count: 18, icon: <Heart className="h-4 w-4" /> },
    { id: 'updates', name: 'Project Updates', count: 12, icon: <TrendingUp className="h-4 w-4" /> },
    { id: 'community', name: 'Community', count: 8, icon: <Users className="h-4 w-4" /> },
    { id: 'events', name: 'Events', count: 10, icon: <Calendar className="h-4 w-4" /> },
    { id: 'research', name: 'Research', count: 15, icon: <FileText className="h-4 w-4" /> },
    { id: 'volunteer', name: 'Volunteer Voices', count: 7, icon: <PenTool className="h-4 w-4" /> },
  ];

  const posts = [
    {
      id: 1,
      title: 'The Transformative Power of Community Gardening',
      excerpt: 'Discover how urban gardening projects are not just growing food, but transforming communities and empowering residents across five cities.',
      author: 'Maria Rodriguez',
      authorRole: 'Community Development Lead',
      authorAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b786d4d3?w=400&h=400&fit=crop',
      date: 'Nov 15, 2024',
      readTime: '8 min read',
      category: 'stories',
      image: 'https://images.unsplash.com/photo-1417733403748-83bbc7c05140?w=800&h=500&fit=crop',
      likes: 142,
      comments: 23,
      views: 1256,
      tags: ['sustainability', 'community', 'urban farming', 'empowerment'],
      featured: true,
    },
    {
      id: 2,
      title: 'Breaking the Cycle: Education in Refugee Camps',
      excerpt: 'How our mobile learning centers are providing quality education to over 5,000 children in refugee settlements across East Africa.',
      author: 'David Chen',
      authorRole: 'Education Program Director',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      date: 'Nov 12, 2024',
      readTime: '12 min read',
      category: 'updates',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=500&fit=crop',
      likes: 89,
      comments: 34,
      views: 987,
      tags: ['education', 'refugees', 'innovation', 'mobile learning'],
      featured: false,
    },
    {
      id: 3,
      title: 'From Recipient to Leader: Sarah\'s Journey',
      excerpt: 'A powerful story of transformation as a former beneficiary becomes a community leader, inspiring dozens to follow in her footsteps.',
      author: 'Amina Hassan',
      authorRole: 'Storytelling Coordinator',
      authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
      date: 'Nov 10, 2024',
      readTime: '6 min read',
      category: 'stories',
      image: 'https://images.unsplash.com/photo-1551836026-d5c2c9b5c17b?w=800&h=500&fit=crop',
      likes: 156,
      comments: 45,
      views: 1845,
      tags: ['leadership', 'transformation', 'empowerment', 'success'],
      featured: true,
    },
    {
      id: 4,
      title: 'Clean Water Project: 6 Months Later',
      excerpt: 'An in-depth look at how our clean water initiative has impacted health, education, and economic opportunities in rural Tanzania.',
      author: 'James Wilson',
      authorRole: 'Water Project Manager',
      authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      date: 'Nov 8, 2024',
      readTime: '10 min read',
      category: 'updates',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=500&fit=crop',
      likes: 203,
      comments: 28,
      views: 1567,
      tags: ['water', 'health', 'impact', 'sustainability'],
      featured: false,
    },
    {
      id: 5,
      title: 'Volunteer Spotlight: The Remote Programmers',
      excerpt: 'How a group of software developers from around the world volunteered their skills to build our new donation platform.',
      author: 'Emma Thompson',
      authorRole: 'Volunteer Coordinator',
      authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      date: 'Nov 5, 2024',
      readTime: '7 min read',
      category: 'volunteer',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop',
      likes: 178,
      comments: 31,
      views: 1345,
      tags: ['volunteers', 'tech', 'innovation', 'remote work'],
      featured: true,
    },
    {
      id: 6,
      title: 'Research: Microfinance Impact Study',
      excerpt: 'New research shows how small loans are creating sustainable livelihoods for women entrepreneurs in Southeast Asia.',
      author: 'Dr. Michael Chen',
      authorRole: 'Research Director',
      authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
      date: 'Nov 3, 2024',
      readTime: '15 min read',
      category: 'research',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop',
      likes: 94,
      comments: 18,
      views: 876,
      tags: ['research', 'microfinance', 'women', 'entrepreneurship'],
      featured: false,
    },
    {
      id: 7,
      title: 'Community Kitchen: More Than Just Food',
      excerpt: 'How our community kitchen program has become a hub for social connection, skill sharing, and cultural exchange.',
      author: 'Carlos Rodriguez',
      authorRole: 'Community Programs Manager',
      authorAvatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005-128?w=400&h=400&fit=crop',
      date: 'Oct 30, 2024',
      readTime: '9 min read',
      category: 'community',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=500&fit=crop',
      likes: 132,
      comments: 42,
      views: 1123,
      tags: ['food', 'community', 'culture', 'social impact'],
      featured: false,
    },
    {
      id: 8,
      title: 'Annual Gala: Behind the Scenes',
      excerpt: 'A look at the planning, partnerships, and people that made our biggest fundraising event of the year a success.',
      author: 'Sophie Williams',
      authorRole: 'Events Manager',
      authorAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b786d4d3?w=400&h=400&fit=crop',
      date: 'Oct 28, 2024',
      readTime: '5 min read',
      category: 'events',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=500&fit=crop',
      likes: 89,
      comments: 15,
      views: 945,
      tags: ['events', 'fundraising', 'partnerships', 'celebration'],
      featured: false,
    },
  ];

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  const searchedPosts = filteredPosts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
    post.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = searchedPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(searchedPosts.length / postsPerPage);

  const featuredPosts = posts.filter(post => post.featured);
  const popularPosts = [...posts].sort((a, b) => b.views - a.views).slice(0, 5);

  const toggleSave = (postId) => {
    if (savedPosts.includes(postId)) {
      setSavedPosts(savedPosts.filter(id => id !== postId));
    } else {
      setSavedPosts([...savedPosts, postId]);
    }
  };

  const toggleLike = (postId) => {
    if (likedPosts.includes(postId)) {
      setLikedPosts(likedPosts.filter(id => id !== postId));
    } else {
      setLikedPosts([...likedPosts, postId]);
    }
  };

  const openPostModal = (post) => {
    setSelectedPost(post);
  };

  const closePostModal = () => {
    setSelectedPost(null);
  };

  const handleShare = async (title, url) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: 'Check out this inspiring story from LightCare',
          url: url || window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900/90 to-blue-800/90 py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=2000&q=80')` }}>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center space-x-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full">
                <PenTool className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-amber-500 to-orange-400 rounded-full">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full">
                <Quote className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Stories of <span className="text-amber-300">Impact</span>
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Dive into inspiring narratives, project updates, and insights from the frontlines of change.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">200+</div>
              <div className="text-blue-200">Articles Published</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">50+</div>
              <div className="text-blue-200">Contributing Authors</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">30k+</div>
              <div className="text-blue-200">Monthly Readers</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-blue-200">Comments & Discussions</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-12 bg-gradient-to-r from-blue-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">
                <Sparkles className="inline-block h-8 w-8 text-amber-500 mr-3" />
                Featured Stories
              </h2>
              <Link 
                to="/blog/featured"
                className="text-blue-600 hover:text-blue-700 font-medium flex items-center"
              >
                View All Featured
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <div key={post.id} className="group bg-white rounded-2xl shadow-xl overflow-hidden">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-amber-500 text-white rounded-full text-xs font-medium">
                        Featured
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <img
                          src={post.authorAvatar}
                          alt={post.author}
                          className="w-10 h-10 rounded-full border-2 border-white shadow"
                        />
                        <div>
                          <div className="font-medium text-gray-900">{post.author}</div>
                          <div className="text-xs text-gray-500">{post.authorRole}</div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => toggleSave(post.id)}
                          className={`p-2 rounded-lg ${
                            savedPosts.includes(post.id)
                              ? 'bg-blue-100 text-blue-600'
                              : 'text-gray-400 hover:text-blue-600 hover:bg-blue-50'
                          }`}
                        >
                          <Bookmark className={`h-5 w-5 ${savedPosts.includes(post.id) ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          onClick={() => toggleLike(post.id)}
                          className={`p-2 rounded-lg ${
                            likedPosts.includes(post.id)
                              ? 'bg-red-100 text-red-600'
                              : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                          }`}
                        >
                          <Heart className={`h-5 w-5 ${likedPosts.includes(post.id) ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {post.date}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {post.readTime}
                        </span>
                      </div>
                      
                      <button 
                        onClick={() => openPostModal(post)}
                        className="text-blue-600 hover:text-blue-700 font-medium flex items-center"
                      >
                        Read Full Story
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Search and Filter Section */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="w-full lg:w-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search stories by title, author, or topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full lg:w-96 pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>
            
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.icon}
                  <span>{category.name}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    selectedCategory === category.id
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-300 text-gray-700'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2.5 rounded-lg ${
                  viewMode === 'grid'
                    ? 'bg-blue-100 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2.5 rounded-lg ${
                  viewMode === 'list'
                    ? 'bg-blue-100 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Blog Posts */}
            <div className="lg:col-span-3">
              {searchedPosts.length > 0 ? (
                <>
                  <div className={`${viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-6'}`}>
                    {currentPosts.map((post) => (
                      <div
                        key={post.id}
                        className={`group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                          viewMode === 'list' ? 'flex' : ''
                        }`}
                      >
                        {/* Image Container */}
                        <div className={`relative ${viewMode === 'list' ? 'w-1/3' : 'h-48'} overflow-hidden`}>
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          
                          {/* Category Badge */}
                          <div className="absolute top-4 left-4">
                            <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-medium">
                              {categories.find(c => c.id === post.category)?.name}
                            </span>
                          </div>
                          
                          {/* Quick Actions */}
                          <div className="absolute top-4 right-4 flex space-x-2">
                            <button
                              onClick={() => toggleSave(post.id)}
                              className={`p-2 rounded-full backdrop-blur-sm ${
                                savedPosts.includes(post.id)
                                  ? 'bg-blue-500/90 text-white'
                                  : 'bg-white/90 text-gray-700 hover:bg-white'
                              }`}
                            >
                              <Bookmark className={`h-4 w-4 ${savedPosts.includes(post.id) ? 'fill-current' : ''}`} />
                            </button>
                          </div>
                        </div>
                        
                        {/* Post Content */}
                        <div className={`p-6 ${viewMode === 'list' ? 'w-2/3' : ''}`}>
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <img
                                src={post.authorAvatar}
                                alt={post.author}
                                className="w-10 h-10 rounded-full border-2 border-white shadow"
                              />
                              <div>
                                <div className="font-medium text-gray-900">{post.author}</div>
                                <div className="text-sm text-gray-500">{post.date}</div>
                              </div>
                            </div>
                          </div>
                          
                          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors cursor-pointer">
                            {post.title}
                          </h3>
                          
                          <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                          
                          <div className="flex flex-wrap gap-2 mb-6">
                            {post.tags.map((tag, index) => (
                              <span key={index} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
                                {tag}
                              </span>
                            ))}
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-6 text-sm text-gray-600">
                              <button
                                onClick={() => toggleLike(post.id)}
                                className={`flex items-center ${likedPosts.includes(post.id) ? 'text-red-600' : 'text-gray-500 hover:text-red-600'}`}
                              >
                                <Heart className={`h-4 w-4 mr-1 ${likedPosts.includes(post.id) ? 'fill-current' : ''}`} />
                                {post.likes + (likedPosts.includes(post.id) ? 1 : 0)}
                              </button>
                              <button className="flex items-center text-gray-500 hover:text-blue-600">
                                <MessageCircle className="h-4 w-4 mr-1" />
                                {post.comments}
                              </button>
                              <div className="flex items-center text-gray-500">
                                <Eye className="h-4 w-4 mr-1" />
                                {post.views}
                              </div>
                              <div className="flex items-center text-gray-500">
                                <Clock className="h-4 w-4 mr-1" />
                                {post.readTime}
                              </div>
                            </div>
                            
                            <button 
                              onClick={() => openPostModal(post)}
                              className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center"
                            >
                              Read More
                              <ArrowRight className="h-4 w-4 ml-1" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex justify-center mt-12">
                      <nav className="flex items-center space-x-2">
                        <button
                          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                          disabled={currentPage === 1}
                          className="p-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed text-gray-600 hover:text-blue-600 hover:bg-gray-100"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        
                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                          let pageNum;
                          if (totalPages <= 5) {
                            pageNum = i + 1;
                          } else if (currentPage <= 3) {
                            pageNum = i + 1;
                          } else if (currentPage >= totalPages - 2) {
                            pageNum = totalPages - 4 + i;
                          } else {
                            pageNum = currentPage - 2 + i;
                          }
                          
                          return (
                            <button
                              key={pageNum}
                              onClick={() => setCurrentPage(pageNum)}
                              className={`px-4 py-2 rounded-lg font-medium ${
                                currentPage === pageNum
                                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                                  : 'text-gray-700 hover:bg-gray-100'
                              }`}
                            >
                              {pageNum}
                            </button>
                          );
                        })}
                        
                        <button
                          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                          disabled={currentPage === totalPages}
                          className="p-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed text-gray-600 hover:text-blue-600 hover:bg-gray-100"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </nav>
                    </div>
                  )}
                </>
              ) : (
                <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
                  <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No Stories Found</h3>
                  <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria.</p>
                  <button 
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Categories */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Categories</h3>
                  <Filter className="h-5 w-5 text-gray-400" />
                </div>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex items-center justify-between w-full p-3 rounded-lg text-left transition-all duration-300 ${
                        selectedCategory === category.id
                          ? 'bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className={`p-2 rounded-lg mr-3 ${
                          selectedCategory === category.id
                            ? 'bg-blue-100 text-blue-600'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {category.icon}
                        </div>
                        <span className={`font-medium ${
                          selectedCategory === category.id
                            ? 'text-blue-700'
                            : 'text-gray-700'
                        }`}>
                          {category.name}
                        </span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        selectedCategory === category.id
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Popular Posts */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 text-white">
                <div className="flex items-center mb-6">
                  <TrendingUp className="h-6 w-6 text-amber-300 mr-3" />
                  <h3 className="text-xl font-bold">Most Popular</h3>
                </div>
                
                <div className="space-y-4">
                  {popularPosts.slice(0, 3).map((post) => (
                    <div key={post.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-white text-sm line-clamp-2">{post.title}</h4>
                        <Eye className="h-4 w-4 text-blue-200" />
                      </div>
                      <div className="text-xs text-blue-200 mb-2 flex items-center justify-between">
                        <span>{post.date}</span>
                        <span>{post.views} views</span>
                      </div>
                      <button 
                        onClick={() => openPostModal(post)}
                        className="text-sm font-medium text-amber-300 hover:text-amber-200 flex items-center"
                      >
                        Read More
                        <ArrowRight className="h-3 w-3 ml-1" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
                <div className="flex items-center mb-6">
                  <Mail className="h-6 w-6 text-white mr-3" />
                  <h3 className="text-xl font-bold">Subscribe</h3>
                </div>
                
                <p className="mb-6 text-green-100 text-sm">
                  Get the latest stories and updates delivered to your inbox.
                </p>
                
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white"
                  />
                  <button className="w-full bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
                    Subscribe Now
                  </button>
                </div>
                
                <p className="text-xs text-green-200 mt-4 text-center">
                  No spam. Unsubscribe anytime.
                </p>
              </div>

              {/* Blog Resources */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Blog Resources</h3>
                
                <div className="space-y-4">
                  <a href="#" className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                    <div className="flex items-center">
                      <Download className="h-5 w-5 text-blue-600 mr-3" />
                      <span className="text-gray-700 group-hover:text-blue-600">Blog Writing Guide</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                  </a>
                  
                  <a href="#" className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                    <div className="flex items-center">
                      <Copy className="h-5 w-5 text-blue-600 mr-3" />
                      <span className="text-gray-700 group-hover:text-blue-600">Guest Post Guidelines</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                  </a>
                  
                  <Link 
                    to="/blog/submit"
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                  >
                    <div className="flex items-center">
                      <PenTool className="h-5 w-5 text-blue-600 mr-3" />
                      <span className="text-gray-700 group-hover:text-blue-600">Submit Your Story</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-amber-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex p-4 bg-gradient-to-r from-blue-500 to-amber-400 rounded-full mb-6">
            <Bell className="h-10 w-10 text-white" />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Never Miss a Story
          </h2>
          
          <p className="text-xl text-gray-700 mb-8">
            Subscribe to our newsletter and get notified about new stories, insights, and updates from our community.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-grow px-6 py-3 bg-white border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 hover:scale-105">
              Subscribe
            </button>
          </div>
          
          <p className="text-sm text-gray-600 mt-4">
            By subscribing, you agree to our Privacy Policy
          </p>
        </div>
      </section>

      {/* Post Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              {/* Close button */}
              <button
                onClick={closePostModal}
                className="absolute top-6 right-6 z-10 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
              >
                <X className="h-5 w-5 text-gray-700" />
              </button>
              
              {/* Featured Image */}
              <div className="relative h-64">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <span className="px-3 py-1 bg-amber-500 text-white rounded-full text-xs font-medium">
                    Featured
                  </span>
                </div>
              </div>
              
              {/* Post Content */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center space-x-4">
                    <img
                      src={selectedPost.authorAvatar}
                      alt={selectedPost.author}
                      className="w-14 h-14 rounded-full border-4 border-white shadow-lg"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900">{selectedPost.author}</h4>
                      <p className="text-sm text-gray-600">{selectedPost.authorRole}</p>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => toggleSave(selectedPost.id)}
                      className={`p-3 rounded-xl ${
                        savedPosts.includes(selectedPost.id)
                          ? 'bg-blue-100 text-blue-600'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Bookmark className={`h-5 w-5 ${savedPosts.includes(selectedPost.id) ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={() => toggleLike(selectedPost.id)}
                      className={`p-3 rounded-xl ${
                        likedPosts.includes(selectedPost.id)
                          ? 'bg-red-100 text-red-600'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Heart className={`h-5 w-5 ${likedPosts.includes(selectedPost.id) ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={() => handleShare(selectedPost.title)}
                      className="p-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200"
                    >
                      <Share2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{selectedPost.title}</h2>
                
                <div className="flex items-center space-x-6 text-gray-600 mb-8">
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    {selectedPost.date}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    {selectedPost.readTime}
                  </div>
                  <div className="flex items-center">
                    <Eye className="h-5 w-5 mr-2" />
                    {selectedPost.views} views
                  </div>
                </div>
                
                <div className="prose prose-lg max-w-none mb-8">
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {selectedPost.excerpt}
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    This is where the full article content would go. The story would expand on the excerpt, 
                    providing detailed insights, personal anecdotes, data, and calls to action. 
                    The content would be formatted with headings, paragraphs, quotes, and images to create 
                    an engaging reading experience.
                  </p>
                </div>
                
                <div className="mb-8">
                  <h4 className="font-bold text-gray-900 mb-4">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedPost.tags.map((tag, index) => (
                      <span key={index} className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="border-t border-gray-200 pt-8">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-6">
                      <button className="flex items-center text-gray-600 hover:text-red-600">
                        <Heart className={`h-5 w-5 mr-2 ${likedPosts.includes(selectedPost.id) ? 'fill-current text-red-600' : ''}`} />
                        Like ({selectedPost.likes + (likedPosts.includes(selectedPost.id) ? 1 : 0)})
                      </button>
                      <button className="flex items-center text-gray-600 hover:text-blue-600">
                        <MessageCircle className="h-5 w-5 mr-2" />
                        Comment ({selectedPost.comments})
                      </button>
                    </div>
                    
                    <div className="flex space-x-3">
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Facebook className="h-5 w-5 text-blue-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Twitter className="h-5 w-5 text-sky-500" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Linkedin className="h-5 w-5 text-blue-700" />
                      </button>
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

export default Blog;