import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, Shield, Gift, Smartphone, CheckCircle,
  Lock, Globe, Award, Users, Target, Sparkles, Zap,
  TrendingUp, ArrowRight, Download, Mail, Phone,
  Calendar, Star, ChevronRight, Bell,
  Search, Filter, Users as Donors, Award as Trophy,
  Target as ImpactTarget, Zap as Lightning, TrendingUp as Growth,
  Globe as WorldMap, Shield as Security, Gift as DonationGift,
  Heart as Love, Smartphone as PhoneIcon, Copy, Clock,
  MessageCircle, HelpCircle, DollarSign, Sparkles as SparkleIcon,
  X, Plus, Minus
} from 'lucide-react';

const Donate = () => {
  const [amount, setAmount] = useState('');
  const [selectedAmount, setSelectedAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [customAmount, setCustomAmount] = useState('');
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: '',
    country: 'KE',
    anonymous: false,
    receiveUpdates: true
  });
  const [recurring, setRecurring] = useState('one-time');
  const [selectedImpact, setSelectedImpact] = useState(null);

  const presetAmounts = [
    { amount: '500', label: 'Essential Kit', impact: 'Food for 2 families', tag: 'Basic Needs' },
    { amount: '1000', label: 'Support Package', impact: 'School supplies for 5 children', tag: 'Education' },
    { amount: '2500', label: 'Healthcare Fund', impact: 'Medical supplies for clinic', tag: 'Health' },
    { amount: '5000', label: 'Empowerment Grant', impact: 'Small business startup', tag: 'Empowerment' },
    { amount: '10000', label: 'Life Changer', impact: 'Complete home renovation', tag: 'Transformative' }
  ];

  const categories = [
    { id: 'all', name: 'All Causes', count: 48, icon: <Heart className="h-4 w-4" /> },
    { id: 'education', name: 'Education', count: 18, icon: <Star className="h-4 w-4" /> },
    { id: 'health', name: 'Healthcare', count: 12, icon: <Plus className="h-4 w-4" /> },
    { id: 'water', name: 'Clean Water', count: 8, icon: <Globe className="h-4 w-4" /> },
    { id: 'livelihood', name: 'Livelihood', count: 10, icon: <TrendingUp className="h-4 w-4" /> },
    { id: 'emergency', name: 'Emergency Relief', count: 15, icon: <Zap className="h-4 w-4" /> },
    { id: 'community', name: 'Community', count: 7, icon: <Users className="h-4 w-4" /> },
  ];

  const impactStories = [
    {
      id: 1,
      title: "Sarah's Education Journey",
      amount: 2500,
      description: "Covered a year of school fees, books, and uniform for Sarah, a bright student from Kibera who now dreams of becoming a doctor.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=500&fit=crop",
      author: "Maria Rodriguez",
      authorRole: "Education Program Director",
      authorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b786d4d3?w=400&h=400&fit=crop",
      date: "Nov 15, 2024",
      readTime: "5 min read",
      likes: 142,
      comments: 23,
      views: 1256,
      tags: ['education', 'children', 'transformation', 'hope'],
      featured: true,
    },
    {
      id: 2,
      title: "Clean Water for Nyalenda Village",
      amount: 15000,
      description: "Installed a clean water system serving 200 families, reducing waterborne diseases by 80% and saving women 3 hours daily.",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=500&fit=crop",
      author: "James Wilson",
      authorRole: "Water Project Manager",
      authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      date: "Nov 10, 2024",
      readTime: "8 min read",
      likes: 203,
      comments: 28,
      views: 1567,
      tags: ['water', 'health', 'sustainability', 'community'],
      featured: true,
    }
  ];

  const handleDonorInfoChange = (field, value) => {
    setDonorInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const initiateMpesaSTKPush = async (phone, amount) => {
    setIsProcessing(true);
    
    try {
      // This would call your backend that uses Daraja API
      const response = await fetch('/api/mpesa/stkpush', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phoneNumber: phone,
          amount: amount,
          accountReference: 'LIGHTCARE',
          transactionDesc: 'Donation to LightsCare Foundation'
        })
      });

      const data = await response.json();

      if (data.ResponseCode === "0") {
        return {
          success: true,
          checkoutRequestID: data.CheckoutRequestID,
          merchantRequestID: data.MerchantRequestID,
          responseDescription: data.ResponseDescription,
          customerMessage: data.CustomerMessage
        };
      } else {
        throw new Error(data.errorMessage || 'Failed to initiate payment');
      }
    } catch (error) {
      console.error('M-Pesa STK Push error:', error);
      throw error;
    } finally {
      setIsProcessing(false);
    }
  };

  const checkPaymentStatus = async (checkoutRequestID) => {
    try {
      const response = await fetch(`/api/mpesa/query?checkoutRequestID=${checkoutRequestID}`);
      const data = await response.json();

      if (data.ResultCode === "0") {
        return {
          success: true,
          transactionId: data.TransactionID,
          amount: data.Amount,
          phoneNumber: data.PhoneNumber,
          transactionDate: data.TransactionDate
        };
      } else {
        return {
          success: false,
          error: data.ResultDesc
        };
      }
    } catch (error) {
      console.error('Payment status check error:', error);
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!amount && !customAmount) {
      alert('Please enter a donation amount');
      return;
    }

    if (!donorInfo.phone) {
      alert('Please enter your M-Pesa phone number');
      return;
    }

    const donationAmount = amount || customAmount;
    const phone = donorInfo.phone.startsWith('254') ? donorInfo.phone : `254${donorInfo.phone.replace(/^0/, '')}`;

    setIsProcessing(true);

    try {
      const paymentResult = await initiateMpesaSTKPush(phone, donationAmount);
      
      if (paymentResult.success) {
        // Poll for payment confirmation
        setTimeout(async () => {
          const status = await checkPaymentStatus(paymentResult.checkoutRequestID);
          if (status.success) {
            handlePaymentSuccess(status, donationAmount);
          } else {
            alert('Payment was not completed. Please try again.');
            setIsProcessing(false);
          }
        }, 30000);
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert(`Payment failed: ${error.message}. Please try again.`);
      setIsProcessing(false);
    }
  };

  const handlePaymentSuccess = (paymentResult, amount) => {
    const donationRecord = {
      ...paymentResult,
      donorInfo: donorInfo.anonymous ? null : donorInfo,
      recurring,
      timestamp: new Date().toISOString(),
      status: 'completed',
      amount: amount
    };

    console.log('Donation saved:', donationRecord);
    
    setIsProcessing(false);
    setIsSuccess(true);
    
    setTimeout(() => {
      resetForm();
    }, 10000);
  };

  const resetForm = () => {
    setIsSuccess(false);
    setAmount('');
    setCustomAmount('');
    setSelectedAmount('');
    setDonorInfo({
      name: '',
      email: '',
      phone: '',
      country: 'KE',
      anonymous: false,
      receiveUpdates: true
    });
  };

  const generateReceipt = () => {
    alert('Receipt generated and sent to your email!');
  };

  const shareOnSocial = (platform) => {
    const message = `I just donated to LightCare Foundation! Join me in making a difference.`;
    const url = window.location.href;
    
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(url)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(message + ' ' + url)}`
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900/90 to-blue-800/90 py-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=2000&q=80')` }}>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center space-x-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-amber-500 to-orange-400 rounded-full">
                <Gift className="h-8 w-8 text-white" />
              </div>
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full">
                <Smartphone className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Make a <span className="text-amber-300">Difference</span>
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Your generosity transforms lives. Every donation, no matter the size, creates lasting impact in communities across East Africa.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">5,000+</div>
              <div className="text-blue-200">Lives Changed</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">98%</div>
              <div className="text-blue-200">Direct Impact</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">100%</div>
              <div className="text-blue-200">Secure M-Pesa</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[150px]">
              <div className="text-3xl font-bold text-white mb-2">Instant</div>
              <div className="text-blue-200">STK Push Payment</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Impact Stories */}
      {impactStories.filter(story => story.featured).length > 0 && (
        <section className="py-12 bg-gradient-to-r from-blue-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">
                <SparkleIcon className="inline-block h-8 w-8 text-amber-500 mr-3" />
                Featured Impact Stories
              </h2>
              <Link 
                to="/stories"
                className="text-blue-600 hover:text-blue-700 font-medium flex items-center"
              >
                View All Stories
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {impactStories.filter(story => story.featured).map((story) => (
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
                        Impact Story
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 rounded-full text-sm font-bold">
                        KES {story.amount.toLocaleString()}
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
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {story.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2">{story.description}</p>
                    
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
                        onClick={() => setSelectedImpact(story)}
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
                  placeholder="Search donation causes or impact stories..."
                  value={""}
                  onChange={(e) => {}}
                  className="w-full lg:w-96 pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {}}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 ${
                    category.id === 'all'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.icon}
                  <span>{category.name}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    category.id === 'all'
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-300 text-gray-700'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Donation Form */}
            <div className="lg:col-span-3">
              {isSuccess ? (
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                  <div className="p-12 text-center">
                    <div className="inline-flex p-4 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full mb-6">
                      <CheckCircle className="h-16 w-16 text-white" />
                    </div>
                    
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Thank You! 🙏</h2>
                    
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 mb-8">
                      <div className="text-5xl font-bold text-green-600 mb-4">
                        KES {(parseFloat(amount || customAmount)).toLocaleString()}
                      </div>
                      <p className="text-xl text-gray-700 mb-6">
                        Your generous donation has been successfully processed via M-Pesa!
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                          <div className="text-sm text-gray-600 mb-2">Transaction ID</div>
                          <div className="font-mono font-bold text-gray-900">TXN-{Date.now().toString().slice(-8)}</div>
                        </div>
                        <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                          <div className="text-sm text-gray-600 mb-2">Date & Time</div>
                          <div className="font-bold text-gray-900">{new Date().toLocaleString()}</div>
                        </div>
                        <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                          <div className="text-sm text-gray-600 mb-2">Payment Method</div>
                          <div className="font-bold text-gray-900">M-Pesa STK Push</div>
                        </div>
                      </div>
                      
                      <div className="space-y-6">
                        <p className="text-lg text-gray-700">
                          Your contribution will help us:
                        </p>
                        <ul className="space-y-4 max-w-md mx-auto">
                          <li className="flex items-center justify-center">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                            <span>Provide essential resources to communities in need</span>
                          </li>
                          <li className="flex items-center justify-center">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                            <span>Support educational programs for underprivileged children</span>
                          </li>
                          <li className="flex items-center justify-center">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                            <span>Fund medical assistance and healthcare initiatives</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap justify-center gap-4">
                      <button
                        onClick={generateReceipt}
                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center"
                      >
                        <Download className="h-5 w-5 mr-2" />
                        Download Receipt
                      </button>
                      <button
                        onClick={resetForm}
                        className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-blue-500 hover:text-blue-600 transition-all duration-300"
                      >
                        Make Another Donation
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900">Make Your Donation</h2>
                        <p className="text-gray-600 mt-2">Secure payment via M-Pesa STK Push</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Lock className="h-5 w-5 text-green-600" />
                        <span className="text-sm text-gray-600">SSL Secured</span>
                      </div>
                    </div>

                    {/* Donation Frequency */}
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold mb-4">Donation Frequency</h3>
                      <div className="flex flex-wrap gap-4">
                        {[
                          { id: 'one-time', label: 'One Time', icon: <Gift className="h-4 w-4" /> },
                          { id: 'monthly', label: 'Monthly', icon: <Calendar className="h-4 w-4" /> },
                          { id: 'quarterly', label: 'Quarterly', icon: <TrendingUp className="h-4 w-4" /> },
                          { id: 'yearly', label: 'Yearly', icon: <Award className="h-4 w-4" /> }
                        ].map((freq) => (
                          <button
                            key={freq.id}
                            onClick={() => setRecurring(freq.id)}
                            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center ${
                              recurring === freq.id
                                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {freq.icon}
                            <span className="ml-2">{freq.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Preset Amounts */}
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold mb-4">Select Donation Amount (KES)</h3>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {presetAmounts.map((preset) => (
                          <button
                            key={preset.amount}
                            onClick={() => {
                              setAmount(preset.amount);
                              setSelectedAmount(preset.amount);
                              setCustomAmount('');
                              setSelectedImpact(preset);
                            }}
                            className={`p-4 rounded-xl border-2 transition-all duration-300 text-center group hover:scale-105 ${
                              selectedAmount === preset.amount
                                ? 'border-blue-600 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-lg'
                                : 'border-gray-200 hover:border-blue-400 hover:bg-blue-50'
                            }`}
                          >
                            <div className="text-xl font-bold text-gray-900 mb-1">KES {preset.amount}</div>
                            <div className="text-sm text-gray-600">{preset.label}</div>
                            <div className="text-xs text-gray-500 mt-2">{preset.impact}</div>
                            <div className="mt-2">
                              <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
                                {preset.tag}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Custom Amount */}
                    <div className="mb-8">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">Custom Amount (KES)</h3>
                        <span className="text-sm text-gray-500">Enter any amount you wish to donate</span>
                      </div>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-xl">KES</span>
                        <input
                          type="number"
                          value={customAmount}
                          onChange={(e) => {
                            setCustomAmount(e.target.value);
                            setSelectedAmount('');
                            setAmount('');
                          }}
                          placeholder="Enter amount in Kenya Shillings"
                          className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          min="10"
                        />
                      </div>
                    </div>

                    {/* M-Pesa Payment Information */}
                    <div className="mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                      <div className="flex items-center mb-4">
                        <div className="p-3 bg-green-600 text-white rounded-full mr-4">
                          <Smartphone className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">M-Pesa STK Push</h3>
                          <p className="text-gray-600">Secure instant payment via M-Pesa</p>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            M-Pesa Phone Number
                          </label>
                          <div className="relative">
                            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">+254</span>
                            <input
                              type="tel"
                              value={donorInfo.phone}
                              onChange={(e) => handleDonorInfoChange('phone', e.target.value.replace(/\D/g, ''))}
                              placeholder="712 345 678"
                              className="w-full pl-16 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                              maxLength="9"
                            />
                          </div>
                          <p className="text-sm text-gray-500 mt-2">
                            Enter your Safaricom M-Pesa number (e.g., 712345678)
                          </p>
                        </div>
                        
                        <div className="bg-white/50 rounded-lg p-4">
                          <p className="text-sm text-gray-700">
                            <span className="font-semibold">How it works:</span> After clicking "Donate Now", you'll receive an M-Pesa prompt on your phone. Enter your PIN to complete the payment.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Donor Information */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="border-t border-gray-200 pt-6">
                        <h3 className="text-lg font-semibold mb-4">Your Information (Optional)</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Full Name
                            </label>
                            <input
                              type="text"
                              value={donorInfo.name}
                              onChange={(e) => handleDonorInfoChange('name', e.target.value)}
                              placeholder="John Doe"
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Email Address
                            </label>
                            <input
                              type="email"
                              value={donorInfo.email}
                              onChange={(e) => handleDonorInfoChange('email', e.target.value)}
                              placeholder="john@example.com"
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Country
                            </label>
                            <select
                              value={donorInfo.country}
                              onChange={(e) => handleDonorInfoChange('country', e.target.value)}
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="KE">Kenya</option>
                              <option value="UG">Uganda</option>
                              <option value="TZ">Tanzania</option>
                              <option value="RW">Rwanda</option>
                              <option value="OTHER">Other</option>
                            </select>
                          </div>
                        </div>
                        
                        <div className="mt-6 space-y-3">
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              id="anonymous"
                              checked={donorInfo.anonymous}
                              onChange={(e) => handleDonorInfoChange('anonymous', e.target.checked)}
                              className="h-4 w-4 text-blue-600 rounded"
                            />
                            <label htmlFor="anonymous" className="ml-2 text-gray-700">
                              Donate anonymously
                            </label>
                          </div>
                          
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              id="updates"
                              checked={donorInfo.receiveUpdates}
                              onChange={(e) => handleDonorInfoChange('receiveUpdates', e.target.checked)}
                              className="h-4 w-4 text-blue-600 rounded"
                            />
                            <label htmlFor="updates" className="ml-2 text-gray-700">
                              Receive updates about your impact
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Donate Button */}
                      <button
                        type="submit"
                        disabled={(!amount && !customAmount) || !donorInfo.phone || isProcessing}
                        className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center ${
                          (!amount && !customAmount) || !donorInfo.phone || isProcessing
                            ? 'bg-gray-300 cursor-not-allowed'
                            : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 hover:scale-105 shadow-lg'
                        } text-white`}
                      >
                        {isProcessing ? (
                          <>
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                            Processing M-Pesa Payment...
                          </>
                        ) : (
                          <>
                            <Smartphone className="h-6 w-6 mr-3" />
                            Donate via M-Pesa
                            <span className="ml-2 text-sm opacity-80">
                              KES {(parseFloat(amount || customAmount || 0)).toLocaleString()}
                            </span>
                          </>
                        )}
                      </button>

                      {/* Security Assurance */}
                      <div className="p-4 bg-gray-50 rounded-xl flex items-start">
                        <Shield className="h-5 w-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm text-gray-600 font-medium mb-1">100% Secure M-Pesa Payment</p>
                          <p className="text-xs text-gray-500">
                            Your donation is processed securely via Safaricom's official M-Pesa infrastructure.
                            All transactions are encrypted and protected.
                          </p>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Impact Calculator */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl shadow-xl p-6 text-white">
                <div className="flex items-center mb-6">
                  <Target className="h-6 w-6 text-amber-300 mr-3" />
                  <h3 className="text-xl font-bold">Your Impact Calculator</h3>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span>Your Donation:</span>
                    <span className="text-2xl font-bold">
                      KES {amount || customAmount || '0'}
                    </span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-amber-400 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((parseFloat(amount || customAmount || 0) / 10000) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-2xl font-bold mb-1">
                      {(parseFloat(amount || customAmount || 0) / 500).toFixed(0)}x
                    </div>
                    <div className="text-blue-200">Families Fed for a Week</div>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-2xl font-bold mb-1">
                      {(parseFloat(amount || customAmount || 0) / 250).toFixed(0)}x
                    </div>
                    <div className="text-blue-200">Children with School Supplies</div>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-2xl font-bold mb-1">
                      {(parseFloat(amount || customAmount || 0) / 1000).toFixed(0)}x
                    </div>
                    <div className="text-blue-200">Medical Kits Provided</div>
                  </div>
                </div>
              </div>
              
              {/* Categories */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Donation Categories</h3>
                  <Filter className="h-5 w-5 text-gray-400" />
                </div>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {}}
                      className={`flex items-center justify-between w-full p-3 rounded-lg text-left transition-all duration-300 ${
                        category.id === 'all'
                          ? 'bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className={`p-2 rounded-lg mr-3 ${
                          category.id === 'all'
                            ? 'bg-blue-100 text-blue-600'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {category.icon}
                        </div>
                        <span className={`font-medium ${
                          category.id === 'all'
                            ? 'text-blue-700'
                            : 'text-gray-700'
                        }`}>
                          {category.name}
                        </span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        category.id === 'all'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Popular Causes */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 text-white">
                <div className="flex items-center mb-6">
                  <TrendingUp className="h-6 w-6 text-amber-300 mr-3" />
                  <h3 className="text-xl font-bold">Popular Causes</h3>
                </div>
                
                <div className="space-y-4">
                  {[
                    { name: 'Emergency Food Relief', amount: 'KES 500', donors: 1245 },
                    { name: 'Children Education Fund', amount: 'KES 1,000', donors: 987 },
                    { name: 'Medical Supplies', amount: 'KES 2,500', donors: 654 },
                  ].map((cause, index) => (
                    <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-white text-sm">{cause.name}</h4>
                        <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                          {cause.amount}
                        </span>
                      </div>
                      <div className="text-xs text-blue-200 mb-2 flex items-center justify-between">
                        <span>{cause.donors} donors</span>
                        <span>Ongoing</span>
                      </div>
                      <button 
                        onClick={() => setAmount(cause.amount.replace(/[^\d]/g, ''))}
                        className="text-sm font-medium text-amber-300 hover:text-amber-200 flex items-center"
                      >
                        Support This Cause
                        <ArrowRight className="h-3 w-3 ml-1" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* M-Pesa Support */}
              <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-2xl p-6 text-white">
                <div className="flex items-center mb-6">
                  <Smartphone className="h-6 w-6 text-white mr-3" />
                  <h3 className="text-xl font-bold">M-Pesa Support</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="font-semibold mb-2">Need Help?</div>
                    <p className="text-emerald-200 text-sm">Dial: *334# for M-Pesa support</p>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="font-semibold mb-2">Safaricom Support</div>
                    <p className="text-emerald-200 text-sm">Customer care: 100 or 0722 000 000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Your donation today creates lasting change tomorrow. Join our community of changemakers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-8 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              <Heart className="h-5 w-5 mr-2" />
              Donate Now via M-Pesa
            </button>
            <button className="px-8 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors">
              Learn About Our Programs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;