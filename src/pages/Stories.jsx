import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, Heart, Users, Star, Sparkles, Quote,
  Calendar, Clock, Eye, MessageCircle, Share2, Bookmark,
  Filter, Search, ChevronRight, ChevronLeft, ArrowRight,
  MapPin, Target, Award, TrendingUp, Video, ImageIcon,
  ExternalLink, Download, Printer, Copy, X
} from 'lucide-react';

const Stories = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStory, setSelectedStory] = useState(null);
  const [savedStories, setSavedStories] = useState([1, 3]);

  const categories = [
    { id: 'all', name: 'All Stories', count: 32 },
    { id: 'education', name: 'Education', count: 12 },
    { id: 'health', name: 'Health & Wellness', count: 8 },
    { id: 'community', name: 'Community', count: 7 },
    { id: 'environment', name: 'Environment', count: 5 },
  ];

  const stories = [
    {
      id: 1,
      title: 'From Street Child to University Student',
      excerpt: 'James overcame incredible odds to become the first in his family to attend university, thanks to our education scholarship program.',
      author: 'Maria Rodriguez',
      authorRole: 'Education Program Director',
      authorAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b786d4d3?w=400&h=400&fit=crop',
      date: 'Nov 15, 2024',
      readTime: '8 min read',
      category: 'education',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=500&fit=crop',
      likes: 142,
      comments: 23,
      views: 1256,
      tags: ['education', 'scholarship', 'transformation', 'success'],
      featured: true,
      location: 'Nairobi, Kenya',
      content: `James grew up in the Mathare slums of Nairobi, where opportunities were scarce and dreams often died young. His parents struggled to make ends meet, and education seemed like a distant luxury.

      Through our Bright Futures Scholarship Program, James received full support for his secondary education. His dedication and hard work paid off when he scored among the top 1% in the national exams.

      Today, James is studying Computer Science at the University of Nairobi. He volunteers at our community center, helping other children discover their potential. "Education didn't just change my life," James says. "It gave me the tools to change my community."`
    },
    {
      id: 2,
      title: 'A Village Transformed: Clean Water for All',
      excerpt: 'How access to clean water changed life in a remote Kenyan village, improving health and creating economic opportunities.',
      author: 'David Chen',
      authorRole: 'Water Project Manager',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      date: 'Nov 10, 2024',
      readTime: '10 min read',
      category: 'environment',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=500&fit=crop',
      likes: 89,
      comments: 34,
      views: 987,
      tags: ['water', 'community', 'health', 'sustainability'],
      featured: true,
      location: 'Kisumu, Kenya',
      content: `For generations, the women of Nyakach village walked 5 kilometers daily to fetch water from a contaminated river. Waterborne diseases were common, and children missed school due to illness.

      Our Clean Water Initiative installed a sustainable water system serving 200 families. The transformation was immediate and profound. Children's health improved dramatically, school attendance increased, and women gained hours each day to pursue education and business opportunities.

      "Before the water project, I spent 4 hours every day fetching water," says Sarah, a mother of three. "Now I have time to tend my vegetable garden and sell at the market. My children are healthier and in school every day."`
    },
    {
      id: 3,
      title: 'Healing Hands: Mobile Clinic Success Story',
      excerpt: 'A mobile health clinic brings essential medical care to remote communities, saving lives and building healthier futures.',
      author: 'Dr. Amina Hassan',
      authorRole: 'Medical Director',
      authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
      date: 'Nov 5, 2024',
      readTime: '6 min read',
      category: 'health',
      image: 'https://images.unsplash.com/photo-1516549655669-df6654e435de?w=800&h=500&fit=crop',
      likes: 156,
      comments: 45,
      views: 1845,
      tags: ['healthcare', 'mobile clinic', 'community health', 'prevention'],
      featured: false,
      location: 'Mombasa, Kenya',
      content: `In the coastal region of Mombasa, many communities lack access to basic healthcare. Our Mobile Health Clinic travels to these remote areas, providing free medical checkups, vaccinations, and health education.

      One patient, Mama Aisha, had been suffering from untreated diabetes for years. Our team diagnosed her condition, provided medication, and taught her how to manage it. "I didn't know what was wrong with me," she says. "Now I feel strong enough to take care of my grandchildren."

      The clinic has served over 5,000 patients in the past year, focusing on preventive care and early detection. Our vaccination drives have protected thousands of children from preventable diseases.`
    },
    {
      id: 4,
      title: 'Women Weaving Futures: Entrepreneurship Success',
      excerpt: 'How micro-loans and business training helped a group of women start successful enterprises and transform their community.',
      author: 'Sophie Williams',
      authorRole: 'Economic Development Lead',
      authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      date: 'Oct 28, 2024',
      readTime: '7 min read',
      category: 'community',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop',
      likes: 203,
      comments: 28,
      views: 1567,
      tags: ['women', 'entrepreneurship', 'economic', 'empowerment'],
      featured: false,
      location: 'Eldoret, Kenya',
      content: `In Eldoret, a group of 15 women came together with a dream of financial independence. Through our Women Empowerment Program, they received business training, micro-loans, and mentorship.

      Grace started a tailoring business, Mary opened a small grocery shop, and Esther began poultry farming. Within a year, they had not only repaid their loans but were also employing other women from their community.

      "The training gave us confidence," says Grace. "The loan gave us a start. Now we're not just supporting our families – we're building a better community for all our children." The success of these women has inspired other groups to start their own businesses.`
    },
  ];

  const filteredStories = stories.filter(story => {
    if (activeCategory !== 'all' && story.category !== activeCategory) return false;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        story.title.toLowerCase().includes(query) ||
        story.excerpt.toLowerCase().includes(query) ||
        story.tags.some(tag => tag.toLowerCase().includes(query)) ||
        story.author.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const featuredStories = stories.filter(story => story.featured);

  const toggleSave = (storyId) => {
    setSavedStories(prev =>
      prev.includes(storyId)
        ? prev.filter(id => id !== storyId)
        : [...prev, storyId]
    );
  };

  const openStory = (story) => {
    setSelectedStory(story);
  };

  const closeStory = () => {
    setSelectedStory(null);
  };

  const handleShare = async (story) => {
    const shareData = {
      title: story.title,
      text: story.excerpt,
      url: `${window.location.origin}/stories/${story.id}`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(shareData.url);
      alert('Story link copied to clipboard!');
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
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-amber-500 to-orange-400 rounded-full">
                <Quote className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full">
                <Heart className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Impact <span className="text-amber-300">Stories</span>
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Real stories of transformation, resilience, and hope from the communities we serve across East Africa.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">32+</div>
              <div className="text-blue-200">Stories Shared</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">5K+</div>
              <div className="text-blue-200">Readers Monthly</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">200+</div>
              <div className="text-blue-200">Comments & Shares</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Stories */}
      {featuredStories.length > 0 && (
        <section className="py-12 bg-gradient-to-r from-blue-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">
                <Sparkles className="inline-block h-8 w-8 text-amber-500 mr-3" />
                Featured Stories
              </h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredStories.map((story) => (
                <div key={story.id} className="group bg-white rounded-2xl shadow-xl overflow-hidden">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-medium">
                        Featured
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <img
                          src={story.authorAvatar}
                          alt={story.author}
                          className="w-10 h-10 rounded-full border-2 border-white shadow"
                        />
                        <div>
                          <div className="font-medium text-gray-900">{story.author}</div>
                          <div className="text-xs text-gray-500">{story.authorRole}</div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => toggleSave(story.id)}
                          className={`p-2 rounded-lg ${
                            savedStories.includes(story.id)
                              ? 'bg-blue-100 text-blue-600'
                              : 'text-gray-400 hover:text-blue-600 hover:bg-blue-50'
                          }`}
                        >
                          <Bookmark className={`h-5 w-5 ${savedStories.includes(story.id) ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {story.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2">{story.excerpt}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {story.date}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {story.readTime}
                        </span>
                      </div>
                      
                      <button 
                        onClick={() => openStory(story)}
                        className="text-blue-600 hover:text-blue-700
                                                font-medium flex items-center group-hover:underline"
                      >
                        Read story
                        <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Sidebar - Categories & Search */}
          <div className="lg:col-span-1 mb-8 lg:mb-0">
            <div className="sticky top-6 space-y-6">
              {/* Search */}
              <div className="bg-white rounded-xl shadow-lg p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search stories..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    >
                      <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                    </button>
                  )}
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <Filter className="h-5 w-5 mr-2 text-blue-600" />
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                        activeCategory === category.id
                          ? 'bg-blue-50 text-blue-700 font-medium'
                          : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <div className="flex items-center">
                        {category.id === 'all' && <BookOpen className="h-4 w-4 mr-3" />}
                        {category.id === 'education' && <Target className="h-4 w-4 mr-3" />}
                        {category.id === 'health' && <Heart className="h-4 w-4 mr-3" />}
                        {category.id === 'community' && <Users className="h-4 w-4 mr-3" />}
                        {category.id === 'environment' && <Sparkles className="h-4 w-4 mr-3" />}
                        {category.name}
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        activeCategory === category.id
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl shadow-lg p-6 text-white">
                <h3 className="text-lg font-bold mb-4">Impact Metrics</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Eye className="h-4 w-4 mr-2" />
                      Total Views
                    </span>
                    <span className="font-bold">5,657</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Heart className="h-4 w-4 mr-2" />
                      Total Likes
                    </span>
                    <span className="font-bold">590</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Total Comments
                    </span>
                    <span className="font-bold">130</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Share2 className="h-4 w-4 mr-2" />
                      Total Shares
                    </span>
                    <span className="font-bold">87</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stories Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  All Impact Stories
                  <span className="ml-3 text-blue-600">
                    ({filteredStories.length})
                  </span>
                </h2>
                <p className="text-gray-600">Real stories from communities across East Africa</p>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {filteredStories.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
                <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No stories found
                </h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredStories.map((story) => (
                  <div key={story.id} className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-shadow">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={story.image}
                        alt={story.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                      <div className="absolute bottom-4 left-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-800 rounded-full text-xs font-medium">
                          {story.category.charAt(0).toUpperCase() + story.category.slice(1)}
                        </span>
                      </div>
                      <button
                        onClick={() => toggleSave(story.id)}
                        className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white"
                      >
                        <Bookmark className={`h-5 w-5 ${
                          savedStories.includes(story.id)
                            ? 'text-blue-600 fill-current'
                            : 'text-gray-600'
                        }`} />
                      </button>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={story.authorAvatar}
                            alt={story.author}
                            className="w-8 h-8 rounded-full"
                          />
                          <div>
                            <div className="font-medium text-gray-900 text-sm">
                              {story.author}
                            </div>
                            <div className="text-xs text-gray-500 flex items-center">
                              <MapPin className="h-3 w-3 mr-1" />
                              {story.location}
                            </div>
                          </div>
                        </div>
                        <div className="text-xs text-gray-500 flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {story.date}
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {story.title}
                      </h3>
                      
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {story.excerpt}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {story.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center text-gray-500 text-sm">
                            <Heart className="h-4 w-4 mr-1" />
                            {story.likes}
                          </div>
                          <div className="flex items-center text-gray-500 text-sm">
                            <MessageCircle className="h-4 w-4 mr-1" />
                            {story.comments}
                          </div>
                          <div className="flex items-center text-gray-500 text-sm">
                            <Eye className="h-4 w-4 mr-1" />
                            {story.views}
                          </div>
                        </div>
                        
                        <button
                          onClick={() => openStory(story)}
                          className="flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm group"
                        >
                          Read more
                          <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Story Modal/Detail View */}
      {selectedStory && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm">
          <div className="min-h-screen px-4 py-8 flex items-center justify-center">
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
              <div className="relative h-64 md:h-80">
                <img
                  src={selectedStory.image}
                  alt={selectedStory.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <button
                  onClick={closeStory}
                  className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30"
                >
                  <X className="h-6 w-6 text-white" />
                </button>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    {selectedStory.title}
                  </h2>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <img
                        src={selectedStory.authorAvatar}
                        alt={selectedStory.author}
                        className="w-12 h-12 rounded-full border-2 border-white"
                      />
                      <div>
                        <div className="font-bold text-lg">{selectedStory.author}</div>
                        <div className="text-white/80">{selectedStory.authorRole}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => toggleSave(selectedStory.id)}
                        className={`p-2 rounded-full ${
                          savedStories.includes(selectedStory.id)
                            ? 'bg-blue-600 text-white'
                            : 'bg-white/20 text-white hover:bg-white/30'
                        }`}
                      >
                        <Bookmark className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleShare(selectedStory)}
                        className="p-2 rounded-full bg-white/20 text-white hover:bg-white/30"
                      >
                        <Share2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="overflow-y-auto max-h-[calc(90vh-16rem)]">
                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap items-center gap-4 mb-6 text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      {selectedStory.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      {selectedStory.readTime}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      {selectedStory.location}
                    </div>
                  </div>
                  
                  <div className="prose max-w-none mb-8">
                    {selectedStory.content.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="text-gray-700 mb-4 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  
                  <div className="border-t border-gray-200 pt-6">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {selectedStory.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center space-x-6 text-gray-600">
                        <button className="flex items-center hover:text-blue-600">
                          <Heart className="h-5 w-5 mr-2" />
                          {selectedStory.likes} Likes
                        </button>
                        <button className="flex items-center hover:text-blue-600">
                          <MessageCircle className="h-5 w-5 mr-2" />
                          {selectedStory.comments} Comments
                        </button>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleShare(selectedStory)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
                        >
                          <Share2 className="h-4 w-4 mr-2" />
                          Share Story
                        </button>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Full Article
                        </button>
                      </div>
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

export default Stories;