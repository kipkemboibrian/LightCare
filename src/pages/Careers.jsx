import React, { useState } from 'react';
import { 
  Briefcase, Users, Globe, Heart, ArrowRight, 
  MapPin, Clock, DollarSign, Award, GraduationCap,
  Calendar, Mail, Phone, Linkedin, Twitter, Filter,
  Search, ChevronDown, BookOpen, Shield, Star
} from 'lucide-react';

const Careers = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [applicationForm, setApplicationForm] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    coverLetter: '',
    resume: null,
    linkedin: '',
    portfolio: ''
  });
  const [isApplying, setIsApplying] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  const categories = [
    { id: 'all', name: 'All Opportunities', icon: <Briefcase className="h-4 w-4" /> },
    { id: 'programs', name: 'Programs', icon: <Heart className="h-4 w-4" /> },
    { id: 'operations', name: 'Operations', icon: <Users className="h-4 w-4" /> },
    { id: 'technology', name: 'Technology', icon: <Globe className="h-4 w-4" /> },
    { id: 'finance', name: 'Finance', icon: <DollarSign className="h-4 w-4" /> },
    { id: 'marketing', name: 'Marketing', icon: <BookOpen className="h-4 w-4" /> },
  ];

  const jobTypes = [
    { id: 'fulltime', name: 'Full-time', color: 'bg-green-100 text-green-800' },
    { id: 'parttime', name: 'Part-time', color: 'bg-blue-100 text-blue-800' },
    { id: 'contract', name: 'Contract', color: 'bg-purple-100 text-purple-800' },
    { id: 'remote', name: 'Remote', color: 'bg-orange-100 text-orange-800' },
    { id: 'internship', name: 'Internship', color: 'bg-pink-100 text-pink-800' },
  ];

  const jobs = [
    {
      id: 1,
      title: 'Program Manager',
      category: 'programs',
      type: 'fulltime',
      location: 'Remote (Global)',
      salary: '$65,000 - $85,000',
      description: 'Lead and manage our education programs, ensuring effective implementation and impact measurement.',
      requirements: ['5+ years program management', 'MA in Development Studies', 'Experience in education sector'],
      postedDate: 'Dec 15, 2024',
      deadline: 'Jan 15, 2025',
      urgent: true
    },
    {
      id: 2,
      title: 'Health Program Coordinator',
      category: 'programs',
      type: 'fulltime',
      location: 'Nairobi, Kenya',
      salary: '$45,000 - $60,000',
      description: 'Coordinate health programs in East Africa, working with local partners and communities.',
      requirements: ['3+ years health program experience', 'Public Health degree', 'Swahili language skills'],
      postedDate: 'Dec 12, 2024',
      deadline: 'Jan 10, 2025',
      urgent: false
    },
    {
      id: 3,
      title: 'Web Developer',
      category: 'technology',
      type: 'fulltime',
      location: 'Remote (US)',
      salary: '$75,000 - $95,000',
      description: 'Build and maintain our digital platforms to support our humanitarian work.',
      requirements: ['3+ years React/Node.js', 'Experience with responsive design', 'Portfolio required'],
      postedDate: 'Dec 10, 2024',
      deadline: 'Jan 5, 2025',
      urgent: true
    },
    {
      id: 4,
      title: 'Finance Analyst',
      category: 'finance',
      type: 'fulltime',
      location: 'Metkei , Kenya',
      salary: '$70,000 - $90,000',
      description: 'Manage financial reporting and analysis for our international programs.',
      requirements: ['CPA certification', '5+ years non-profit finance', 'International experience'],
      postedDate: 'Dec 8, 2024',
      deadline: 'Jan 8, 2025',
      urgent: false
    },
    {
      id: 5,
      title: 'Marketing Intern',
      category: 'marketing',
      type: 'internship',
      location: 'Remote',
      salary: 'Stipend available',
      description: 'Support our marketing team in creating content and managing social media campaigns.',
      requirements: ['Currently enrolled in university', 'Social media experience', 'Strong writing skills'],
      postedDate: 'Dec 5, 2024',
      deadline: 'Dec 31, 2024',
      urgent: true
    },
    {
      id: 6,
      title: 'Community Outreach Specialist',
      category: 'operations',
      type: 'contract',
      location: 'Dhaka, Bangladesh',
      salary: '$35,000 - $45,000',
      description: 'Engage with local communities and build partnerships for our development programs.',
      requirements: ['Bengali language fluency', '2+ years community work', 'Relationship building skills'],
      postedDate: 'Dec 3, 2024',
      deadline: 'Dec 28, 2024',
      urgent: false
    },
    {
      id: 7,
      title: 'Monitoring & Evaluation Officer',
      category: 'operations',
      type: 'fulltime',
      location: 'Remote (Africa Region)',
      salary: '$50,000 - $65,000',
      description: 'Design and implement M&E frameworks for our programs across Africa.',
      requirements: ['MA in Statistics or related', '3+ years M&E experience', 'French language skills'],
      postedDate: 'Nov 30, 2024',
      deadline: 'Dec 30, 2024',
      urgent: false
    },
    {
      id: 8,
      title: 'Grant Writer',
      category: 'operations',
      type: 'parttime',
      location: 'Remote',
      salary: '$55,000 - $70,000',
      description: 'Write compelling grant proposals to secure funding for our humanitarian work.',
      requirements: ['Proven grant writing success', '5+ years experience', 'Excellent research skills'],
      postedDate: 'Nov 28, 2024',
      deadline: 'Dec 25, 2024',
      urgent: true
    },
  ];

  const filteredJobs = selectedCategory === 'all' 
    ? jobs 
    : jobs.filter(job => job.category === selectedCategory);

  const searchedJobs = filteredJobs.filter(job => 
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleApply = (job) => {
    setSelectedJob(job);
    setApplicationForm({
      ...applicationForm,
      position: job.title
    });
    setIsApplying(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setApplicationForm({
      ...applicationForm,
      [name]: value
    });
  };

  const handleFileChange = (e) => {
    setApplicationForm({
      ...applicationForm,
      resume: e.target.files[0]
    });
  };

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    // In a real app, you would submit to your backend
    console.log('Application submitted:', applicationForm);
    alert('Application submitted successfully!');
    setIsApplying(false);
    setApplicationForm({
      name: '',
      email: '',
      phone: '',
      position: '',
      coverLetter: '',
      resume: null,
      linkedin: '',
      portfolio: ''
    });
  };

  const benefits = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Meaningful Work',
      description: 'Make a real difference in people\'s lives every day'
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Global Impact',
      description: 'Work on projects that span across continents'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Diverse Team',
      description: 'Collaborate with passionate people from around the world'
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Career Growth',
      description: 'Continuous learning and development opportunities'
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Work-Life Balance',
      description: 'Flexible schedules and remote work options'
    },
    {
      icon: <DollarSign className="h-8 w-8" />,
      title: 'Competitive Compensation',
      description: 'Fair pay with comprehensive benefits package'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900/90 to-blue-800/90 py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://i.postimg.cc/3Nm0qr4J/bg.jpg')` }}>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center p-4 bg-white/20 backdrop-blur-sm rounded-full mb-6">
              <Briefcase className="h-12 w-12 text-white" />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Join Our <span className="text-amber-300">Team</span>
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed mb-8">
              Build a career with purpose. Join our mission to create positive change in communities around the world.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl font-bold text-white mb-2">50+</div>
                <div className="text-blue-200">Team Members</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl font-bold text-white mb-2">40+</div>
                <div className="text-blue-200">Countries</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-3xl font-bold text-white mb-2">15+</div>
                <div className="text-blue-200">Open Positions</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Work With Us?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're more than just a workplace. We're a community of changemakers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-300">
                <div className="inline-flex p-3 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl text-white mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Search & Filters */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="w-full lg:w-96">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search jobs by title, location, or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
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

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 flex items-center space-x-2"
            >
              <Filter className="h-4 w-4" />
              <span>More Filters</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Additional Filters */}
          {showFilters && (
            <div className="mt-6 p-6 bg-gray-50 rounded-xl">
              <h4 className="font-bold text-gray-900 mb-4">Job Type</h4>
              <div className="flex flex-wrap gap-3">
                {jobTypes.map((type) => (
                  <button
                    key={type.id}
                    className={`px-4 py-2 rounded-lg font-medium ${type.color}`}
                  >
                    {type.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Open Positions</h2>
            <p className="text-gray-600">{searchedJobs.length} positions available</p>
          </div>

          {searchedJobs.length > 0 ? (
            <div className="space-y-6">
              {searchedJobs.map((job) => (
                <div key={job.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                  <div className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h3>
                            <div className="flex flex-wrap gap-3 mb-4">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${jobTypes.find(t => t.id === job.type)?.color}`}>
                                {job.type.charAt(0).toUpperCase() + job.type.slice(1)}
                              </span>
                              {job.urgent && (
                                <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                                  Urgent Hiring
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-2xl font-bold text-blue-600">{job.salary}</div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                          <div className="flex items-center text-gray-600">
                            <MapPin className="h-5 w-5 mr-2" />
                            {job.location}
                          </div>
                          <div className="flex items-center text-gray-600">
                            <Calendar className="h-5 w-5 mr-2" />
                            Posted: {job.postedDate}
                          </div>
                          <div className="flex items-center text-gray-600">
                            <Clock className="h-5 w-5 mr-2" />
                            Deadline: {job.deadline}
                          </div>
                        </div>
                        
                        <p className="text-gray-700 mb-4">{job.description}</p>
                        
                        <div className="mb-6">
                          <h4 className="font-bold text-gray-900 mb-2">Key Requirements:</h4>
                          <ul className="list-disc list-inside text-gray-600 space-y-1">
                            {job.requirements.map((req, index) => (
                              <li key={index}>{req}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      
                      <div className="md:w-64">
                        <button
                          onClick={() => handleApply(job)}
                          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 mb-4"
                        >
                          Apply Now
                        </button>
                        <button className="w-full border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors">
                          Save Job
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
              <Briefcase className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No Positions Found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search criteria or check back later.</p>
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

      {/* Application Modal */}
      {isApplying && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              {/* Header */}
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Apply for {applicationForm.position}</h2>
                  <p className="text-gray-600">Submit your application and join our mission</p>
                </div>
                <button
                  onClick={() => setIsApplying(false)}
                  className="p-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200"
                >
                  ✕
                </button>
              </div>
              
              {/* Application Form */}
              <form onSubmit={handleSubmitApplication} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={applicationForm.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={applicationForm.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={applicationForm.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+1 (234) 567-8900"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn Profile</label>
                    <input
                      type="url"
                      name="linkedin"
                      value={applicationForm.linkedin}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="https://linkedin.com/in/username"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Cover Letter *</label>
                  <textarea
                    name="coverLetter"
                    value={applicationForm.coverLetter}
                    onChange={handleInputChange}
                    required
                    rows="4"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Tell us why you're interested in this position and why you'd be a great fit..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Resume/CV *</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-500 transition-colors">
                    <input
                      type="file"
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx"
                      required
                      className="hidden"
                      id="resume-upload"
                    />
                    <label htmlFor="resume-upload" className="cursor-pointer">
                      {applicationForm.resume ? (
                        <div>
                          <p className="text-gray-600">Selected: {applicationForm.resume.name}</p>
                          <p className="text-sm text-gray-500">Click to change file</p>
                        </div>
                      ) : (
                        <>
                          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                          <p className="text-sm text-gray-500">PDF, DOC, DOCX up to 5MB</p>
                        </>
                      )}
                    </label>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Portfolio/Website (Optional)</label>
                  <input
                    type="url"
                    name="portfolio"
                    value={applicationForm.portfolio}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://yourportfolio.com"
                  />
                </div>
                
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="terms"
                    required
                    className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="terms" className="text-sm text-gray-600">
                    I agree to the processing of my data according to the{' '}
                    <a href="/privacy" className="text-blue-600 hover:text-blue-700">Privacy Policy</a>
                  </label>
                </div>
                
                <div className="flex gap-4 pt-6">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
                  >
                    Submit Application
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsApplying(false)}
                    className="flex-1 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex p-4 bg-white/20 backdrop-blur-sm rounded-full mb-6">
            <Users className="h-12 w-12 text-white" />
          </div>
          
          <h2 className="text-4xl font-bold text-white mb-6">Not Seeing the Right Fit?</h2>
          <p className="text-xl text-blue-200 mb-10 max-w-3xl mx-auto">
            We're always looking for passionate individuals. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105">
              Submit General Application
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors">
              Contact Recruitment
            </button>
          </div>
        </div>
      </section>

      {/* Footer Contact */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-50 to-amber-50 rounded-2xl shadow-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Contact Recruitment</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-blue-600" />
                    <span>careers@lightcare.org</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-blue-600" />
                    <span>+1 (800) 123-4567 ext. 2</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  <a href="#" className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200">
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a href="#" className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200">
                    <Twitter className="h-5 w-5" />
                  </a>
                </div>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Application Tips</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Tailor your cover letter to the specific role</li>
                  <li>• Highlight relevant experience</li>
                  <li>• Show your passion for our mission</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;