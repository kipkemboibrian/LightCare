import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, Users, Calendar, ChevronLeft, ChevronRight, 
  Quote, Award, Globe, Shield, BookOpen, Gift, Phone, 
  ArrowRight, HandHeart, Target, Clock,
  Star, MapPin, Mail, Facebook, Twitter, Instagram,
  Youtube, Eye, TrendingUp, CheckCircle, Sun, Moon, Sparkles,
  Play, VolumeX, Maximize2
} from 'lucide-react';

const Home = () => {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [imageSliderIndex, setImageSliderIndex] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isVideoHovered, setIsVideoHovered] = useState(false);
  const [stats, setStats] = useState([
    { number: 50, current: 0, label: "Lives Touched", icon: <Heart className="h-8 w-8" />, color: "text-red-600" },
    { number: 15, current: 0, label: "Communities Served", icon: <Users className="h-8 w-8" />, color: "text-green-600" },
    { number: 100000, current: 0, label: "Meals Provided", icon: <Gift className="h-8 w-8" />, color: "text-amber-600" },
    { number: 100000, current: 0, label: "Volunteers", icon: <BookOpen className="h-8 w-8" />, color: "text-blue-600" }
    
  ]);

  const quotes = [
    "Where there is darkness, we bring light. Where there is despair, we bring hope.",
    "We cannot hold a torch to light another's path without brightening our own.",
    "No act of kindness, no matter how small, is ever wasted.",
    "Hope is being able to see that there is light despite all of the darkness.",
    "The best way to find yourself is to lose yourself in the service of others."
  ];

  const testimonials = [
    {
      text: "LightsCare Foundation brought light to our community when we needed it most. Their dedication is truly inspiring.",
      author: "Joseph Kibet",
      role: "Community Leader",
      image: "https://i.postimg.cc/xjvKDLnT/IMG-20260214-WA0007.jpg"
    },
    {
      text: "The educational programs changed my children's future. Thank you for bringing hope to our family.",
      author: "Andrew Kiptoo",
      role: "Parent & Beneficiary",
      image: "https://i.postimg.cc/R0pgtKq2/IMG-20260214-WA0008-(1)-(1).jpg"
    },
    {
      text: "As a volunteer, I've witnessed firsthand the incredible impact LightsCare makes every single day.",
      author: "Ann Barsulai",
      role: "Volunteer",
      image: "https://i.postimg.cc/63MsPyj6/trashed-1773689784-IMG-20260214-WA0012-(1)-(1)-(1).jpg"
    }
  ];

  const impactImages = [
    "https://i.postimg.cc/kXJhyrPN/bg2.jpg",
    "https://i.postimg.cc/GmvST41D/IMG-20260209-WA0009.jpg",
    "https://i.postimg.cc/vmV9ZnF9/IMG-20260209-WA0005.jpg",
    "https://i.postimg.cc/k51N2CDc/IMG-20260209-WA0008.jpg",
    "https://i.postimg.cc/LXSq403f/IMG-20260209-WA0001.jpg"
  ];

  // Auto-rotate quotes
  useEffect(() => {
    const quoteInterval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 5000);

    return () => clearInterval(quoteInterval);
  }, [quotes.length]);

  // Animate stats
  useEffect(() => {
    const animateStats = () => {
      setStats(prevStats => prevStats.map(stat => {
        const increment = Math.ceil(stat.number / 50);
        return {
          ...stat,
          current: Math.min(stat.current + increment, stat.number)
        };
      }));
    };

    const statInterval = setInterval(animateStats, 50);
    
    // Stop animation after reaching target
    setTimeout(() => {
      clearInterval(statInterval);
      setStats(prevStats => prevStats.map(stat => ({ ...stat, current: stat.number })));
    }, 2500);

    return () => clearInterval(statInterval);
  }, []);

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const nextImage = () => {
    setImageSliderIndex((prev) => (prev + 1) % impactImages.length);
  };

  const prevImage = () => {
    setImageSliderIndex((prev) => (prev - 1 + impactImages.length) % impactImages.length);
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M+';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K+';
    return num.toLocaleString() + '+';
  };

  return (
    <div className="bg-white">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: `url('https://i.postimg.cc/GmvST41D/IMG-20260209-WA0009.jpg')`,
            backgroundBlendMode: 'overlay',
            backgroundColor: 'rgba(0, 0, 0, 0.5)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/70 via-blue-800/50 to-blue-900/70"></div>
        </div>
        
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-blue-300 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.2}s`,
                opacity: 0.3
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          {/* Logo with animated icons */}
          <div className="mb-12 animate-fade-in-up">
            <div className="flex justify-center mb-6 relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-amber-500 rounded-full blur opacity-20 animate-pulse"></div>
              <img 
                src="https://i.postimg.cc/SNFzPCgC/Whats-App-Image-2026-01-27-at-9-55-59-PM.jpg" 
                alt="LightsCare Foundation Logo" 
                className="h-28 w-auto relative z-10 drop-shadow-2xl"
              />
              <div className="absolute -top-2 -right-2">
                <Sun className="h-8 w-8 text-amber-400 animate-spin-slow" />
              </div>
              <div className="absolute -bottom-2 -left-2">
                <Moon className="h-8 w-8 text-blue-300 animate-pulse" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight tracking-tight">
              <span className="text-white drop-shadow-2xl relative">
                LightsCare
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-amber-400 blur-2xl opacity-30 -z-10"></div>
              </span>
              <span className="block text-2xl md:text-3xl lg:text-4xl font-light text-blue-100 mt-4 tracking-widest">
                FOUNDATION
              </span>
            </h1>
          </div>
          
          {/* Auto-changing Quote with improved animation */}
          <div className="relative mb-12 max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-10 border border-white/30 shadow-2xl">
              <Quote className="h-10 w-10 text-blue-300 absolute top-6 left-6 animate-pulse" />
              <div className="min-h-[120px] flex items-center justify-center">
                <p className="text-xl md:text-2xl lg:text-3xl text-white italic px-8 text-center transition-all duration-1000 ease-in-out transform">
                  "{quotes[quoteIndex]}"
                </p>
              </div>
              <Quote className="h-10 w-10 text-amber-300 absolute bottom-6 right-6 transform rotate-180 animate-pulse" />
              
              {/* Quote indicators */}
              <div className="flex justify-center mt-8 space-x-3">
                {quotes.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setQuoteIndex(index)}
                    className={`h-2 rounded-full transition-all duration-500 ease-out ${
                      index === quoteIndex 
                        ? 'bg-gradient-to-r from-blue-400 to-amber-400 w-10' 
                        : 'bg-white/40 hover:bg-white/60 w-3'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* CTA Buttons with improved hover effects */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Link
              to="/donate"
              className="group relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 text-white px-10 py-5 rounded-xl font-bold hover:scale-105 transition-all duration-500 shadow-2xl hover:shadow-blue-500/50 flex items-center justify-center animate-shimmer"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent bg-[length:200%_100%] animate-shimmer"></div>
              <Heart className="h-6 w-6 mr-3 relative z-10 group-hover:animate-pulse" />
              <span className="relative z-10 text-lg">Make a Donation</span>
              <ArrowRight className="h-5 w-5 ml-3 relative z-10 group-hover:translate-x-2 transition-transform" />
            </Link>
            
            <Link
              to="/volunteer"
              className="group relative overflow-hidden bg-white/20 backdrop-blur-sm border-2 border-white text-white px-10 py-5 rounded-xl font-bold hover:scale-105 transition-all duration-500 hover:bg-white/30 flex items-center justify-center"
            >
              <Users className="h-6 w-6 mr-3 group-hover:rotate-12 transition-transform" />
              <span className="text-lg">Become a Volunteer</span>
              <Sparkles className="h-5 w-5 ml-3 text-amber-300" />
            </Link>
          </div>
        </div>
        
        {/* Scroll indicator with animation */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center text-blue-100">
            <span className="text-sm mb-3 font-medium tracking-wider">SCROLL TO EXPLORE</span>
            <div className="w-8 h-12 border-2 border-white/40 rounded-full flex justify-center relative">
              <div className="w-1.5 h-4 bg-gradient-to-b from-blue-400 to-amber-300 rounded-full mt-2 animate-scroll"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section with animated counters */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-20">
            <span className="relative">
              Our Impact Journey
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-500 to-amber-400 rounded-full"></div>
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="group relative bg-white rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-amber-400 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                <div className="relative">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br from-white to-gray-50 shadow-lg ${stat.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {stat.icon}
                  </div>
                  <div className="text-5xl font-black text-gray-900 mb-3">
                    {formatNumber(stat.current)}
                  </div>
                  <div className="text-lg font-semibold text-gray-800 mb-4">{stat.label}</div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${stat.color.replace('text-', 'bg-')} transition-all duration-1000 ease-out`}
                      style={{ width: `${(stat.current / stat.number) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision with improved layout */}
      <section className="py-20 bg-gradient-to-br from-blue-50/50 to-gray-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in-left">
              <div className="inline-flex items-center space-x-3 mb-8">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Our Mission & Vision
                </h2>
              </div>
              <div className="space-y-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-blue-500 hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center mb-6">
                    <div className="p-3 bg-blue-100 rounded-lg mr-4">
                      <Target className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    To illuminate lives through compassionate outreach, sustainable programs, and 
                    community empowerment, bringing hope and positive change to those in need.
                  </p>
                </div>
                
                <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-green-500 hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center mb-6">
                    <div className="p-3 bg-green-100 rounded-lg mr-4">
                      <Eye className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    A world where every individual has access to opportunities, can thrive in 
                    their community, and contribute to building a brighter future for all.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="animate-fade-in-right">
              <div 
                className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl group"
                style={{
                  backgroundImage: `url('https://i.postimg.cc/nLNJ2rMw/glow.png')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-blue-800/40 to-transparent"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-10">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-3 bg-gradient-to-r from-green-400 to-blue-500 rounded-xl shadow-lg">
                      <CheckCircle className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold tracking-widest text-blue-200">SINCE 2010</div>
                      <div className="text-2xl font-bold text-white">15 Years of Impact</div>
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">Transforming Communities</h3>
                  <p className="text-blue-100 text-lg mb-8">
                    Join us in our journey to create lasting positive change and build brighter futures
                  </p>
                  <div className="flex space-x-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white">50+</div>
                      <div className="text-blue-200 text-sm">Countries</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white">20+</div>
                      <div className="text-blue-200 text-sm">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white">100K+</div>
                      <div className="text-blue-200 text-sm">Volunteers</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Programs with enhanced design */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our Core Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dedicated programs designed to create sustainable impact in communities worldwide
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Light of Education",
                description: "Providing quality education through scholarships, learning centers, and educational resources for underprivileged children.",
                icon: <BookOpen className="h-10 w-10" />,
                color: "from-blue-500 to-blue-600",
                bgColor: "bg-blue-50",
                achievements: ["2,500+ scholarships", "50+ learning centers", "10,000+ books distributed"],
                image: "https://i.postimg.cc/43L66MGS/bg.jpg",
                link: "/programs/education"
              },
              {
                title: "Ray of Health",
                description: "Medical camps, health awareness programs, emergency medical support, and wellness initiatives for communities.",
                icon: <Heart className="h-10 w-10" />,
                color: "from-red-500 to-red-600",
                bgColor: "bg-red-50",
                achievements: ["50,000+ medical services", "100+ health camps", "5,000+ families supported"],
                image: "https://i.postimg.cc/3xpJyFNH/IMG-20260209-WA0014.jpg",
                link: "/programs/health"
              },
              {
                title: "Glow of Sustainability",
                description: "Environmental conservation, sustainable livelihood programs, and community development initiatives.",
                icon: <Globe className="h-10 w-10" />,
                color: "from-green-500 to-green-600",
                bgColor: "bg-green-50",
                achievements: ["100+ green projects", "500+ trees planted", "20+ sustainable farms"],
                image: "https://i.postimg.cc/C1htgS9V/IMG-20260209-WA0006.jpg",
                link: "/programs/sustainability"
              }
            ].map((program, index) => (
              <div 
                key={index} 
                className="group bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={program.image} 
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className={`absolute top-6 right-6 bg-gradient-to-r ${program.color} p-4 rounded-xl shadow-lg`}>
                    {program.icon}
                  </div>
                  <div className="absolute bottom-6 left-6">
                    <div className="text-white text-sm font-semibold tracking-wider">LIGHTSCARE PROGRAM</div>
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{program.title}</h3>
                  <p className="text-gray-600 mb-6">{program.description}</p>
                  
                  <div className="space-y-3 mb-8">
                    {program.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-center">
                        <div className={`p-2 rounded-lg ${program.bgColor} mr-3`}>
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        </div>
                        <span className="text-gray-700 font-medium">{achievement}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link
                    to={program.link}
                    className="inline-flex items-center text-blue-600 font-bold hover:text-blue-700 group/link"
                  >
                    <span>Explore Program</span>
                    <ArrowRight className="h-5 w-5 ml-2 group-hover/link:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Gallery with improved navigation */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our Impact Gallery
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Witness the transformation we're creating in communities around the world
            </p>
          </div>
          
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <div 
                className="flex transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${imageSliderIndex * 100}%)` }}
              >
                {impactImages.map((img, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <div className="relative h-[500px] md:h-[600px] lg:h-[700px]">
                      <img 
                        src={img} 
                        alt={`Our Impact ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex items-end">
                        <div className="p-10 text-white">
                          <div className="flex items-center space-x-3 mb-6">
                            <div className="w-4 h-4 bg-gradient-to-r from-blue-400 to-amber-400 rounded-full animate-pulse"></div>
                            <div className="text-sm font-bold tracking-widest">IMPACT STORY #{index + 1}</div>
                          </div>
                          <h3 className="text-3xl md:text-4xl font-bold mb-4">
                            {["Community Development", "Educational Programs", "Healthcare Initiatives", "Disaster Relief", "Sustainable Projects"][index]}
                          </h3>
                          <p className="text-xl opacity-90 mb-6 max-w-3xl">
                            {[
                              "Building stronger communities through empowerment and sustainable development",
                              "Providing access to quality education for children in underserved areas",
                              "Bringing healthcare services and medical support to remote communities",
                              "Rapid response and relief efforts during natural disasters and crises",
                              "Creating sustainable solutions for environmental conservation and economic growth"
                            ][index]}
                          </p>
                          <div className="flex items-center space-x-4">
                            <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                              📍 Multiple Locations
                            </div>
                            <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                              👥 500+ Beneficiaries
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <button 
              onClick={prevImage}
              className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300"
            >
              <ChevronLeft className="h-6 w-6 text-gray-800" />
            </button>
            
            <button 
              onClick={nextImage}
              className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300"
            >
              <ChevronRight className="h-6 w-6 text-gray-800" />
            </button>
            
            <div className="flex justify-center mt-8 space-x-3">
              {impactImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setImageSliderIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === imageSliderIndex 
                      ? 'bg-gradient-to-r from-blue-600 to-amber-500 w-10' 
                      : 'bg-gray-300 hover:bg-gray-400 w-3'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials with enhanced design */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Stories of Transformation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from those whose lives have been touched by our work
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-gray-100 rounded-3xl shadow-2xl p-8 md:p-12">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-2/5">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-amber-400 rounded-full blur opacity-20 animate-pulse"></div>
                  <img 
                    src={testimonials[testimonialIndex].image}
                    alt={testimonials[testimonialIndex].author}
                    className="relative w-64 h-64 rounded-full object-cover mx-auto border-8 border-white shadow-2xl"
                  />
                  <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-600 to-blue-700 p-5 rounded-full shadow-2xl">
                    <HandHeart className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-4 -left-4 bg-gradient-to-r from-amber-400 to-orange-400 p-4 rounded-full shadow-lg">
                    <Quote className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="lg:w-3/5">
                <div className="relative">
                  <Quote className="h-12 w-12 text-blue-300 absolute -top-6 -left-6" />
                  <div className="text-2xl text-gray-800 italic mb-10 leading-relaxed transition-all duration-500 ease-in-out min-h-[180px] flex items-center">
                    "{testimonials[testimonialIndex].text}"
                  </div>
                  <div className="border-t border-gray-300 pt-8">
                    <div className="text-2xl font-bold text-gray-900 mb-2">
                      {testimonials[testimonialIndex].author}
                    </div>
                    <div className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent">
                      {testimonials[testimonialIndex].role}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center mt-12 space-x-4">
              <button 
                onClick={prevTestimonial}
                className="p-3 rounded-full bg-white hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <ChevronLeft className="h-6 w-6 text-gray-700" />
              </button>
              
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setTestimonialIndex(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    index === testimonialIndex 
                      ? 'bg-gradient-to-r from-blue-600 to-amber-500 w-10' 
                      : 'bg-gray-300 hover:bg-gray-400 w-6'
                  }`}
                />
              ))}
              
              <button 
                onClick={nextTestimonial}
                className="p-3 rounded-full bg-white hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <ChevronRight className="h-6 w-6 text-gray-700" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LIGHTSCARE EVENTS VIDEO SECTION - NEW ADDITION */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-30 -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-20 -translate-x-48 translate-y-48"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-blue-500 to-amber-500 rounded-full mb-6 shadow-lg">
              <Play className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Experience LightsCare Events
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
              Watch how we conduct our transformative events in the LightaCare style
            </p>
            <div className="flex items-center justify-center space-x-4 text-gray-500">
              <div className="flex items-center">
                <VolumeX className="h-5 w-5 mr-2" />
                <span>Silent Playback</span>
              </div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                <span>Continuous Loop</span>
              </div>
            </div>
          </div>
          
          {/* Video Container */}
          <div 
            className="relative group rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-900 to-black animate-fade-in-up hover:shadow-3xl transition-all duration-500"
            onMouseEnter={() => setIsVideoHovered(true)}
            onMouseLeave={() => setIsVideoHovered(false)}
          >
            {/* Video Frame with Custom Styling */}
            <div className="relative aspect-video">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/3E20r534TjU?list=RD3E20r534TjU&autoplay=1&mute=1&loop=1&playlist=3E20r534TjU&controls=0&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&disablekb=1"
                title="LightsCare Foundation Events Experience"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
              
              {/* Custom Overlay Elements */}
              <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 transition-opacity duration-300 ${isVideoHovered ? 'opacity-0' : 'opacity-100'}`}></div>
              
              {/* Custom Controls Overlay */}
              <div className={`absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent transition-transform duration-300 ${isVideoHovered ? 'translate-y-0' : 'translate-y-4'}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="px-3 py-1 bg-gradient-to-r from-blue-500 to-amber-500 rounded-full text-white text-sm font-bold">
                        LIGHTCARE STYLE
                      </div>
                      <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">
                        🔄 Auto-loop
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Our Event Experience
                    </h3>
                    <p className="text-gray-300 max-w-2xl">
                      This silent, looping video showcases the LightsCare approach: creating calm, inspiring 
                      environments where meaningful connections and positive change can flourish.
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors cursor-pointer">
                      <VolumeX className="h-6 w-6 text-white" />
                    </div>
                    <div className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors cursor-pointer">
                      <Maximize2 className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Top Overlay Badge */}
              <div className="absolute top-8 left-8">
                <div className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full shadow-lg backdrop-blur-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
                    <span className="text-white font-semibold text-sm tracking-wider">EVENTS EXPERIENCE</span>
                  </div>
                </div>
              </div>
              
              {/* Floating Particles Effect */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-blue-400 rounded-full animate-float"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${i * 0.5}s`,
                      opacity: 0.5
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* Description Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: "Calm & Inspiring",
                description: "Our events create peaceful environments where meaningful conversations and connections can thrive.",
                icon: "🌅",
                color: "from-blue-100 to-blue-50"
              },
              {
                title: "Community Focused",
                description: "Every event is designed to bring people together, fostering unity and shared purpose.",
                icon: "🤝",
                color: "from-amber-100 to-amber-50"
              },
              {
                title: "Transformative Atmosphere",
                description: "We believe the environment shapes the experience, creating spaces for positive change.",
                icon: "✨",
                color: "from-green-100 to-green-50"
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} mb-6 text-3xl`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
          
          {/* Call to Action */}
          <div className="text-center mt-16">
            <Link
              to="/events"
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all duration-300 group"
            >
              <Calendar className="h-6 w-6 mr-3 group-hover:rotate-12 transition-transform" />
              <span className="text-lg">View All Events & Schedule</span>
              <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Achievements */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white mb-20">
            <h2 className="text-4xl font-bold mb-6">
              Recent Achievements & Awards
            </h2>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Recognized globally for our commitment to excellence and impact
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Excellence in Education Award",
                description: "Recognized for outstanding contribution to child education and literacy programs",
                icon: <Award className="h-10 w-10" />,
                color: "from-blue-400 to-cyan-400",
                year: "2024",
                organization: "Global Education Foundation"
              },
              {
                title: "Healthcare Innovation Award",
                description: "Awarded for innovative community healthcare programs and medical outreach",
                icon: <Heart className="h-10 w-10" />,
                color: "from-red-400 to-pink-400",
                year: "2023",
                organization: "World Health Organization"
              },
              {
                title: "Sustainable Development Honor",
                description: "Honored for environmental conservation and sustainable community projects",
                icon: <Globe className="h-10 w-10" />,
                color: "from-green-400 to-emerald-400",
                year: "2023",
                organization: "UN Sustainable Development"
              },
              {
                title: "Community Impact Recognition",
                description: "Recognized for significant community transformation and empowerment",
                icon: <TrendingUp className="h-10 w-10" />,
                color: "from-amber-400 to-orange-400",
                year: "2024",
                organization: "International Development Council"
              }
            ].map((achievement, index) => (
              <div 
                key={index} 
                className="group bg-white/10 backdrop-blur-sm rounded-3xl p-8 hover:bg-white/15 transition-all duration-500 hover:-translate-y-2 border border-white/20 hover:border-white/30 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${achievement.color} mb-6 shadow-lg`}>
                  {achievement.icon}
                </div>
                <div className="text-sm font-semibold text-blue-200 mb-3">{achievement.year} • {achievement.organization}</div>
                <h3 className="text-xl font-bold text-white mb-4">{achievement.title}</h3>
                <p className="text-blue-100 text-sm leading-relaxed">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA with enhanced design */}
      <section className="py-24 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_white_1px,_transparent_1px)] bg-[length:40px_40px]"></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="inline-flex items-center justify-center p-6 bg-gradient-to-r from-blue-500 to-amber-500 rounded-full mb-10 shadow-2xl">
            <Star className="h-16 w-16 text-white" />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            Ready to Make a <span className="bg-gradient-to-r from-amber-300 to-yellow-300 bg-clip-text text-transparent">Difference?</span>
          </h2>
          
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-blue-100 leading-relaxed">
            Join thousands of compassionate supporters who are helping us illuminate lives and create lasting positive change around the world.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link
              to="/donate"
              className="group relative overflow-hidden bg-white text-blue-600 px-12 py-5 rounded-xl font-bold hover:bg-gray-50 transition-all duration-500 hover:scale-105 shadow-2xl flex items-center justify-center"
            >
              <Heart className="h-6 w-6 mr-3 group-hover:animate-pulse" />
              <span className="text-lg">Donate Now</span>
              <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-2 transition-transform" />
            </Link>
            
            <Link
              to="/volunteer"
              className="group relative overflow-hidden bg-transparent border-2 border-white text-white px-12 py-5 rounded-xl font-bold hover:bg-white/10 transition-all duration-500 hover:scale-105 flex items-center justify-center"
            >
              <Users className="h-6 w-6 mr-3" />
              <span className="text-lg">Volunteer Today</span>
            </Link>
            
            <Link
              to="/contact"
              className="group relative overflow-hidden bg-gradient-to-r from-amber-500 to-orange-500 text-white px-12 py-5 rounded-xl font-bold hover:from-amber-600 hover:to-orange-600 transition-all duration-500 hover:scale-105 shadow-lg flex items-center justify-center"
            >
              <Phone className="h-6 w-6 mr-3" />
              <span className="text-lg">Contact Us</span>
            </Link>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-12">
            <div className="flex items-center space-x-2 text-blue-200">
              <Shield className="h-5 w-5" />
              <span className="font-medium">100% Transparency</span>
            </div>
            <div className="flex items-center space-x-2 text-blue-200">
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">Verified Non-Profit</span>
            </div>
            <div className="flex items-center space-x-2 text-blue-200">
              <Globe className="h-5 w-5" />
              <span className="font-medium">Global Impact</span>
            </div>
          </div>
          
          <div className="flex justify-center space-x-8">
            <a href="#" className="text-blue-200 hover:text-white hover:scale-110 transition-all duration-300">
              <Facebook className="h-8 w-8" />
            </a>
            <a href="#" className="text-blue-200 hover:text-white hover:scale-110 transition-all duration-300">
              <Twitter className="h-8 w-8" />
            </a>
            <a href="#" className="text-blue-200 hover:text-white hover:scale-110 transition-all duration-300">
              <Instagram className="h-8 w-8" />
            </a>
            <a href="#" className="text-blue-200 hover:text-white hover:scale-110 transition-all duration-300">
              <Youtube className="h-8 w-8" />
            </a>
          </div>
          
          <div className="mt-16 pt-8 border-t border-white/20">
            <p className="text-blue-200">
              LightCare Foundation • Registered Charity #LCF-2024 • Since 2010
            </p>
            <p className="text-blue-300 text-sm mt-2">
              Making a difference, one life at a time
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;