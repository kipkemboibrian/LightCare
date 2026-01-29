import React from 'react';
import { Home, Search, HelpCircle, ArrowLeft, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Animated 404 */}
        <div className="relative mb-8">
          <div className="text-[200px] md:text-[300px] font-bold text-blue-900/10 leading-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <AlertTriangle className="h-40 w-40 text-amber-500 animate-pulse" />
          </div>
        </div>

        {/* Message */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Oops! The page you're looking for seems to have wandered off. Let's get you back on track.
          </p>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: <Home className="h-8 w-8" />,
              title: 'Go Home',
              description: 'Return to the homepage',
              href: '/',
              color: 'from-blue-600 to-blue-700'
            },
            {
              icon: <Search className="h-8 w-8" />,
              title: 'Search',
              description: 'Find what you need',
              href: '/search',
              color: 'from-green-600 to-emerald-700'
            },
            {
              icon: <HelpCircle className="h-8 w-8" />,
              title: 'Get Help',
              description: 'Contact support',
              href: '/contact',
              color: 'from-purple-600 to-purple-700'
            }
          ].map((item, index) => (
            <Link
              key={index}
              to={item.href}
              className={`bg-gradient-to-r ${item.color} text-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2`}
            >
              <div className="inline-flex p-3 bg-white/20 backdrop-blur-sm rounded-full mb-4">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-white/80">{item.description}</p>
            </Link>
          ))}
        </div>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search our website..."
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-lg"
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-colors">
              Search
            </button>
          </div>
        </div>

        {/* Popular Pages */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Popular Pages</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: 'About Us', href: '/about' },
              { name: 'Programs', href: '/programs' },
              { name: 'Donate', href: '/donate' },
              { name: 'Volunteer', href: '/volunteer' },
              { name: 'Gallery', href: '/gallery' },
              { name: 'Contact', href: '/contact' },
              { name: 'FAQ', href: '/faq' },
              { name: 'Blog', href: '/blog' }
            ].map((page, index) => (
              <Link
                key={index}
                to={page.href}
                className="px-6 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all duration-300"
              >
                {page.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Back Button */}
        <div className="flex justify-center">
          <button
            onClick={() => window.history.back()}
            className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-gray-700 to-gray-900 text-white rounded-xl font-semibold hover:from-gray-800 hover:to-gray-900 transition-all duration-300 hover:scale-105"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Go Back</span>
          </button>
        </div>

        {/* Contact Help */}
        <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-amber-50 rounded-2xl border border-blue-100">
          <p className="text-gray-700">
            Still can't find what you're looking for?{' '}
            <Link to="/contact" className="text-blue-600 hover:text-blue-700 font-semibold">
              Contact our support team
            </Link>{' '}
            for assistance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;