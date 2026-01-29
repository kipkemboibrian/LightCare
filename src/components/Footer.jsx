import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, Users, Globe, Mail, Phone, MapPin, 
  Facebook, Twitter, Instagram, Linkedin, Youtube,
  ArrowRight, Shield, Sparkles, BookOpen, Calendar
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Programs',
      links: [
        { name: 'Education', path: '/programs/education' },
        { name: 'Healthcare', path: '/programs/health' },
        { name: 'Sustainability', path: '/programs/sustainability' },
        { name: 'Children\'s Welfare', path: '/programs/children' },
        { name: 'Community Development', path: '/programs/community' },
      ]
    },
    {
      title: 'Get Involved',
      links: [
        { name: 'Donate', path: '/donate' },
        { name: 'Volunteer', path: '/volunteer' },
        { name: 'Careers', path: '/careers' },
        { name: 'Events', path: '/events' },
        { name: 'Partnerships', path: '/contact' },
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Blog', path: '/blog' },
        { name: 'Impact Stories', path: '/stories' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'FAQ', path: '/faq' },
        { name: 'Reports', path: '/about' },
      ]
    }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, color: 'text-blue-600 hover:text-blue-700', link: '#' },
    { name: 'Twitter', icon: Twitter, color: 'text-sky-500 hover:text-sky-600', link: '#' },
    { name: 'Instagram', icon: Instagram, color: 'text-pink-600 hover:text-pink-700', link: '#' },
    { name: 'LinkedIn', icon: Linkedin, color: 'text-blue-700 hover:text-blue-800', link: '#' },
    { name: 'YouTube', icon: Youtube, color: 'text-red-600 hover:text-red-700', link: '#' },
  ];

  return (
    <footer className="bg-gradient-to-br from-blue-900 to-blue-950 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <Link to="/" className="flex items-center space-x-3 group">
                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-amber-300 rounded-full blur opacity-20 group-hover:opacity-30"></div>
                  <div className="relative bg-white rounded-xl p-2">
                    <div className="w-12 h-12 flex items-center justify-center">
                      <img 
                        src="https://i.postimg.cc/SNFzPCgC/Whats-App-Image-2026-01-27-at-9-55-59-PM.jpg" 
                        alt="LightCare Logo"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-xl font-black">LightCare</div>
                  <div className="text-xs font-bold text-blue-300 tracking-widest">FOUNDATION</div>
                </div>
              </Link>
            </div>
            
            <p className="text-blue-200 mb-6 leading-relaxed">
              Illuminating lives through sustainable development, education, and community empowerment.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-amber-400" />
                <span className="text-sm">+254 701 766 236</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-amber-400" />
                <span className="text-sm">info@lightcare.org</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-amber-400" />
                <span className="text-sm">KVDA Plaza, Eldoret, Kenya</span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((column, index) => (
            <div key={index}>
              <h3 className="text-lg font-bold mb-6 text-white flex items-center">
                {column.title === 'Programs' && <Globe className="h-5 w-5 mr-2" />}
                {column.title === 'Get Involved' && <Users className="h-5 w-5 mr-2" />}
                {column.title === 'Resources' && <BookOpen className="h-5 w-5 mr-2" />}
                {column.title}
              </h3>
              <ul className="space-y-3">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.path}
                      className="text-blue-200 hover:text-amber-300 hover:translate-x-1 transition-all duration-300 flex items-center group"
                    >
                      <ArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-blue-800 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center space-x-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${social.color} transition-colors p-2 hover:bg-white/10 rounded-lg`}
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <Link to="/privacy" className="text-blue-200 hover:text-amber-300 text-sm flex items-center">
              <Shield className="h-3 w-3 mr-2" />
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-blue-200 hover:text-amber-300 text-sm flex items-center">
              <Sparkles className="h-3 w-3 mr-2" />
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-blue-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <div className="mb-4 md:mb-0">
              <p className="text-blue-300 text-sm">
                © {currentYear} LightCare Foundation. All rights reserved.
              </p>
            </div>
            
            <div className="text-blue-300 text-sm">
              <p className="flex items-center justify-center md:justify-start">
                <Heart className="h-3 w-3 mr-1 text-amber-400 fill-current" />
                Made with compassion to illuminate lives worldwide
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;