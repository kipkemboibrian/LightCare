import React, { useState, useRef } from 'react';
import { 
  Search, X, Camera, Heart, Download, 
  Share2, ChevronLeft, ChevronRight, Calendar, 
  MapPin, Users, Grid, List, Image as ImageIcon, 
  Video, ArrowRight, Eye, Clock, Globe, Award, 
  Hash, Star, Sparkles, Bookmark, Link, Upload, Trash2
} from 'lucide-react';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [likedImages, setLikedImages] = useState([1, 3, 5]);
  const [currentPage, setCurrentPage] = useState(1);
  const [images, setImages] = useState([
    {
      id: 1,
      category: 'events',
      src: 'https://i.postimg.cc/63c0LZHg/IMG-20260209-WA0013.jpg',
      title: 'Annual Charity Gala 2024',
      description: 'Our annual fundraising gala at the Grand Ballroom',
      date: 'Dec 15, 2024',
      location: ',Kenya',
      photographer: 'Alex Johnson',
      likes: 142,
      downloads: 56,
      tags: ['gala', 'fundraising', 'dinner', 'charity'],
      userUploaded: false
    },
    {
      id: 2,
      category: 'community',
      src: 'https://i.postimg.cc/brRKndbw/IMG-20260209-WA0007.jpg',
      title: 'Community Health Camp',
      description: 'Free medical checkup camp in rural community',
      date: 'Nov 10, 2024',
      location: ' Kenya',
      photographer: 'Maria Garcia',
      likes: 89,
      downloads: 34,
      tags: ['health', 'medical', 'community', 'rural'],
      userUploaded: false
    },
    {
      id: 3,
      category: 'projects',
      src: 'https://i.postimg.cc/3RfGxFSF/IMG-20260209-WA0011.jpg',
      title: 'tree planting drive',
      description: 'Training farmers in sustainable agricultural practices',
      date: 'Oct 22, 2024',
      location: 'Eldoret',
      photographer: 'David Kimutai',
      likes: 156,
      downloads: 67,
      tags: ['agriculture', 'sustainability', 'training', 'farmers'],
      userUploaded: false
    },
    {
      id: 4,
      category: 'events',
      src: 'https://i.postimg.cc/k51N2CDc/IMG-20260209-WA0008.jpg',
      title: 'Childrens home visitation',
      description: 'Volunteers cleaning up coastal areas',
      date: 'Sep 18, 2024',
      location: 'Eldoret , Kenya',
      photographer: 'Raj Patel',
      likes: 203,
      downloads: 78,
      tags: ['environment', 'cleanup', 'volunteers', 'beach'],
      userUploaded: false
    },
    {
      id: 5,
      category: 'projects',
      src: 'https://i.postimg.cc/pTS9HXr4/IMG-20260127-WA0013.jpg',
      title: 'Elderly visistings',
      description: 'Students graduating from our scholarship program',
      date: 'Aug 30, 2024',
      location: 'Philippines',
      photographer: 'Sarah Chen',
      likes: 178,
      downloads: 45,
      tags: ['education', 'students', 'graduation', 'success'],
      userUploaded: false
    },
 {
      id: 6,
      category: 'projects',
      src: 'https://i.postimg.cc/yNkgrZY2/IMG-20260209-WA0010.jpg',
      title: 'Elderly visistings',
      description: 'Students graduating from our scholarship program',
      date: 'Aug 30, 2024',
      location: 'Philippines',
      photographer: 'Sarah Chen',
      likes: 178,
      downloads: 45,
      tags: ['education', 'students', 'graduation', 'success'],
      userUploaded: false
    },

  ]);
  
  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    category: 'community',
    location: '',
    photographer: '',
    tags: '',
    imageUrl: '',
    imageFile: null,
    preview: null
  });
  
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  const imagesPerPage = 9;

  const categories = [
    { id: 'all', name: 'All Photos', icon: <Grid className="h-4 w-4" /> },
    { id: 'events', name: 'Events', icon: <Calendar className="h-4 w-4" /> },
    { id: 'community', name: 'Community', icon: <Users className="h-4 w-4" /> },
    { id: 'projects', name: 'Projects', icon: <Globe className="h-4 w-4" /> },
  ];

  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  const searchedImages = filteredImages.filter(image => 
    image.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    image.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    image.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
    image.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const indexOfLastImage = currentPage * imagesPerPage;
  const indexOfFirstImage = indexOfLastImage - imagesPerPage;
  const currentImages = searchedImages.slice(indexOfFirstImage, indexOfLastImage);
  const totalPages = Math.ceil(searchedImages.length / imagesPerPage);

  const toggleLike = (imageId) => {
    if (likedImages.includes(imageId)) {
      setLikedImages(likedImages.filter(id => id !== imageId));
    } else {
      setLikedImages([...likedImages, imageId]);
    }
  };

  const openImageModal = (image) => {
    setSelectedImage(image);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  const handleDownload = (imageSrc, imageTitle) => {
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = `lightcare-${imageTitle.toLowerCase().replace(/\s+/g, '-')}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('File size should be less than 10MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadForm({
          ...uploadForm,
          imageFile: file,
          preview: reader.result,
          imageUrl: ''
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUploadForm({
      ...uploadForm,
      [name]: value
    });
  };

  const handleUpload = async () => {
    if (!uploadForm.title.trim()) {
      alert('Please enter a title for your image');
      return;
    }

    if (!uploadForm.imageUrl && !uploadForm.imageFile) {
      alert('Please either upload an image or provide an image URL');
      return;
    }

    setIsUploading(true);

    try {
      let imageSrc;
      
      if (uploadForm.imageFile) {
        // In a real app, you would upload to a server here
        // For demo, we'll use the local preview
        imageSrc = uploadForm.preview;
      } else {
        // Validate URL
        try {
          new URL(uploadForm.imageUrl);
          imageSrc = uploadForm.imageUrl;
        } catch {
          alert('Please enter a valid image URL');
          setIsUploading(false);
          return;
        }
      }

      const newImage = {
        id: Date.now(), // Unique ID
        category: uploadForm.category,
        src: imageSrc,
        title: uploadForm.title,
        description: uploadForm.description || 'No description provided',
        date: new Date().toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'short', 
          day: 'numeric' 
        }),
        location: uploadForm.location || 'Location not specified',
        photographer: uploadForm.photographer || 'Anonymous User',
        likes: 0,
        downloads: 0,
        tags: uploadForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag) || ['user-uploaded'],
        userUploaded: true
      };

      // Add new image to the beginning of the images array
      setImages([newImage, ...images]);
      
      // Reset form
      setUploadForm({
        title: '',
        description: '',
        category: 'community',
        location: '',
        photographer: '',
        tags: '',
        imageUrl: '',
        imageFile: null,
        preview: null
      });
      
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      
      alert('Image uploaded successfully!');
      
      // Switch to show all images including the new one
      setSelectedCategory('all');
      setCurrentPage(1);
      
    } catch (error) {
      console.error('Upload error:', error);
      alert('Failed to upload image. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const removeUploadedImage = (imageId) => {
    if (window.confirm('Are you sure you want to remove this image?')) {
      setImages(images.filter(img => img.id !== imageId));
    }
  };

  const clearUploadForm = () => {
    setUploadForm({
      title: '',
      description: '',
      category: 'community',
      location: '',
      photographer: '',
      tags: '',
      imageUrl: '',
      imageFile: null,
      preview: null
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900/90 to-blue-800/90 py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://i.postimg.cc/63c0LZHg/IMG-20260209-WA0013.jpg')` }}>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center space-x-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full">
                <Camera className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-amber-500 to-orange-400 rounded-full">
                <ImageIcon className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full">
                <Video className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our <span className="text-amber-300">Gallery</span>
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Visual stories of impact, community transformation, and moments that inspire change.
            </p>
          </div>
        </div>
      </section>

      {/* Controls Section */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="w-full lg:w-96">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search photos by title, description, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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

      {/* Gallery Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {searchedImages.length > 0 ? (
            <>
              <div className={`${viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-6'}`}>
                {currentImages.map((image) => (
                  <div
                    key={image.id}
                    className={`group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                      viewMode === 'list' ? 'flex' : ''
                    }`}
                  >
                    {/* Image Container */}
                    <div className={`relative ${viewMode === 'list' ? 'w-1/3' : 'h-64'} overflow-hidden`}>
                      <img
                        src={image.src}
                        alt={image.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 cursor-pointer"
                        onClick={() => openImageModal(image)}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      {/* Quick Actions */}
                      <div className="absolute top-4 right-4 flex space-x-2">
                        {image.userUploaded && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              removeUploadedImage(image.id);
                            }}
                            className="p-2 bg-white/90 backdrop-blur-sm text-red-600 rounded-full hover:bg-red-50"
                            title="Remove image"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleLike(image.id);
                          }}
                          className={`p-2 rounded-full backdrop-blur-sm ${
                            likedImages.includes(image.id)
                              ? 'bg-red-500/90 text-white'
                              : 'bg-white/90 text-gray-700 hover:bg-white'
                          }`}
                        >
                          <Heart className={`h-4 w-4 ${likedImages.includes(image.id) ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownload(image.src, image.title);
                          }}
                          className="p-2 bg-white/90 backdrop-blur-sm text-gray-700 rounded-full hover:bg-white"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                      
                      {/* Category Badge */}
                      <div className="absolute bottom-4 left-4">
                        <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-medium capitalize">
                          {image.category}
                        </span>
                        {image.userUploaded && (
                          <span className="ml-2 px-3 py-1 bg-green-600 text-white rounded-full text-xs font-medium">
                            User Upload
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Image Info */}
                    <div className={`p-6 ${viewMode === 'list' ? 'w-2/3' : ''}`}>
                      <h3 
                        className="text-xl font-bold text-gray-900 mb-3 cursor-pointer hover:text-blue-600 transition-colors"
                        onClick={() => openImageModal(image)}
                      >
                        {image.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 line-clamp-2">{image.description}</p>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="h-4 w-4 mr-2" />
                          {image.date}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <MapPin className="h-4 w-4 mr-2" />
                          {image.location}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Camera className="h-4 w-4 mr-2" />
                          Photo by {image.photographer}
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-6">
                        {image.tags.map((tag, index) => (
                          <span key={index} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="flex items-center">
                            <Heart className={`h-4 w-4 mr-1 ${likedImages.includes(image.id) ? 'text-red-500 fill-current' : 'text-gray-400'}`} />
                            {image.likes + (likedImages.includes(image.id) ? 1 : 0)}
                          </span>
                          <span className="flex items-center">
                            <Download className="h-4 w-4 mr-1 text-gray-400" />
                            {image.downloads}
                          </span>
                          <span className="flex items-center">
                            <Eye className="h-4 w-4 mr-1 text-gray-400" />
                            {Math.floor(Math.random() * 500) + 100}
                          </span>
                        </div>
                        
                        <button
                          onClick={() => openImageModal(image)}
                          className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center"
                        >
                          View Details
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
              <ImageIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No Photos Found</h3>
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
      </section>

      {/* Upload Section */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="md:flex">
              <div className="md:w-2/5 bg-gradient-to-br from-blue-600 to-blue-800 p-8 text-white flex flex-col justify-center">
                <div className="text-center">
                  <div className="inline-flex p-4 bg-white/20 backdrop-blur-sm rounded-full mb-6">
                    <Upload className="h-12 w-12" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Share Your Moments</h3>
                  <p className="text-blue-200">
                    Upload your photos or add image links. Your images will appear directly in the gallery!
                  </p>
                </div>
              </div>
              
              <div className="md:w-3/5 p-8">
                <h4 className="text-xl font-bold text-gray-900 mb-6">Add Your Photos</h4>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Photo Title *</label>
                      <input
                        type="text"
                        name="title"
                        value={uploadForm.title}
                        onChange={handleInputChange}
                        placeholder="Enter a descriptive title..."
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                      <select
                        name="category"
                        value={uploadForm.category}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        {categories.filter(cat => cat.id !== 'all').map(category => (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      name="description"
                      value={uploadForm.description}
                      onChange={handleInputChange}
                      placeholder="Tell us about this moment..."
                      rows="2"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                      <input
                        type="text"
                        name="location"
                        value={uploadForm.location}
                        onChange={handleInputChange}
                        placeholder="e.g., New York, USA"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Photographer</label>
                      <input
                        type="text"
                        name="photographer"
                        value={uploadForm.photographer}
                        onChange={handleInputChange}
                        placeholder="Your name or leave blank for anonymous"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma separated)</label>
                    <input
                      type="text"
                      name="tags"
                      value={uploadForm.tags}
                      onChange={handleInputChange}
                      placeholder="e.g., community, event, nature"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  {/* Image Upload Options */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Upload Photo</label>
                      <div 
                        className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-500 transition-colors cursor-pointer"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        {uploadForm.preview ? (
                          <div className="space-y-4">
                            <img 
                              src={uploadForm.preview} 
                              alt="Preview" 
                              className="mx-auto h-32 w-32 object-cover rounded-lg"
                            />
                            <p className="text-sm text-gray-600">Click to change image</p>
                          </div>
                        ) : (
                          <>
                            <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-600 mb-2">Click to browse or drag & drop</p>
                            <p className="text-sm text-gray-500">JPG, PNG up to 10MB</p>
                          </>
                        )}
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleFileSelect}
                          className="hidden"
                        />
                      </div>
                    </div>
                    
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">OR</span>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                      <div className="relative">
                        <Link className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          name="imageUrl"
                          value={uploadForm.imageUrl}
                          onChange={handleInputChange}
                          placeholder="https://example.com/your-image.jpg"
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <button
                      onClick={handleUpload}
                      disabled={isUploading || (!uploadForm.imageUrl && !uploadForm.imageFile)}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      {isUploading ? (
                        <span className="flex items-center justify-center">
                          <svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Uploading...
                        </span>
                      ) : 'Upload Now'}
                    </button>
                    <button
                      onClick={clearUploadForm}
                      className="flex-1 border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                  
                  <p className="text-sm text-gray-500 text-center">
                    Uploaded images will appear immediately in the gallery. You can remove your own images anytime.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div className="relative">
              {/* Close button */}
              <button
                onClick={closeImageModal}
                className="absolute top-6 right-6 z-10 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
              >
                <X className="h-5 w-5 text-gray-700" />
              </button>
              
              {/* Image */}
              <div className="relative h-96">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              
              {/* Image Details */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{selectedImage.title}</h3>
                    <p className="text-gray-600 mb-4">{selectedImage.description}</p>
                  </div>
                  <div className="flex space-x-3">
                    {selectedImage.userUploaded && (
                      <button
                        onClick={() => {
                          removeUploadedImage(selectedImage.id);
                          closeImageModal();
                        }}
                        className="p-3 bg-red-100 text-red-600 rounded-xl hover:bg-red-200"
                        title="Remove this image"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    )}
                    <button
                      onClick={() => toggleLike(selectedImage.id)}
                      className={`p-3 rounded-xl ${
                        likedImages.includes(selectedImage.id)
                          ? 'bg-red-100 text-red-600'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Heart className={`h-5 w-5 ${likedImages.includes(selectedImage.id) ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={() => handleDownload(selectedImage.src, selectedImage.title)}
                      className="p-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200"
                    >
                      <Download className="h-5 w-5" />
                    </button>
                    <button className="p-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200">
                      <Share2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <div className="grid grid-cols-2 gap-6 mb-8">
                      <div className="bg-blue-50 rounded-xl p-4">
                        <div className="flex items-center mb-2">
                          <Calendar className="h-5 w-5 text-blue-600 mr-3" />
                          <span className="font-medium text-gray-900">Date</span>
                        </div>
                        <div className="text-gray-700">{selectedImage.date}</div>
                      </div>
                      <div className="bg-blue-50 rounded-xl p-4">
                        <div className="flex items-center mb-2">
                          <MapPin className="h-5 w-5 text-blue-600 mr-3" />
                          <span className="font-medium text-gray-900">Location</span>
                        </div>
                        <div className="text-gray-700">{selectedImage.location}</div>
                      </div>
                      <div className="bg-blue-50 rounded-xl p-4">
                        <div className="flex items-center mb-2">
                          <Camera className="h-5 w-5 text-blue-600 mr-3" />
                          <span className="font-medium text-gray-900">Photographer</span>
                        </div>
                        <div className="text-gray-700">{selectedImage.photographer}</div>
                      </div>
                      <div className="bg-blue-50 rounded-xl p-4">
                        <div className="flex items-center mb-2">
                          <Hash className="h-5 w-5 text-blue-600 mr-3" />
                          <span className="font-medium text-gray-900">Category</span>
                        </div>
                        <div className="text-gray-700 capitalize">{selectedImage.category}</div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-4">Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedImage.tags.map((tag, index) => (
                          <span key={index} className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h4 className="font-bold text-gray-900 mb-4">Photo Stats</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Likes</span>
                          <span className="font-medium">{selectedImage.likes + (likedImages.includes(selectedImage.id) ? 1 : 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Downloads</span>
                          <span className="font-medium">{selectedImage.downloads}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Views</span>
                          <span className="font-medium">{Math.floor(Math.random() * 500) + 100}</span>
                        </div>
                      </div>
                    </div>
                    
                    {selectedImage.userUploaded && (
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100">
                        <h4 className="font-bold text-gray-900 mb-4">User Upload</h4>
                        <p className="text-sm text-gray-600 mb-4">
                          This image was uploaded by a community member. You can remove it using the trash icon above.
                        </p>
                      </div>
                    )}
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

export default Gallery;