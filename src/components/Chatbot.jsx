import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageCircle, X, Minimize2, Maximize2, Send, 
  Clock, Sparkles, Users, Heart, Globe, 
  Bot, User, ThumbsUp, ThumbsDown, Paperclip,
  Mic, Smile, HelpCircle, CheckCircle, AlertCircle
} from 'lucide-react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! 👋 I'm your LightsCare assistant. How can I help you today?", sender: 'bot', timestamp: new Date(Date.now() - 60000) },
    { id: 2, text: "You can ask me about donations, programs, volunteering, or anything else!", sender: 'bot', timestamp: new Date(Date.now() - 30000) }
  ]);
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Load SiteChatify script
  useEffect(() => {
    const loadChatbot = () => {
      const d = document;
      const s = d.createElement("script");
      s.src = "https://www.sitechatify.com/api/widget";
      s.async = true;
      s.onload = function() {
        window.$sitechatify = window.$sitechatify || [];
        window.$sitechatify.push({
          chatbotId: "697b15ddf2a9c9db3a14f590",
          appUrl: "https://www.sitechatify.com"
        });
      };
      d.body.appendChild(s);
    };

    if (document.readyState === "complete" || document.readyState === "interactive") {
      setTimeout(loadChatbot, 2000);
    } else {
      document.addEventListener("DOMContentLoaded", loadChatbot);
    }

    // Simulate online status
    const interval = setInterval(() => {
      setIsOnline(Math.random() > 0.2);
    }, 60000);

    // Listen for chatbot open event from navbar
    const handleOpenChat = () => {
      setIsOpen(true);
      setIsMinimized(false);
    };

    window.addEventListener('openChatbot', handleOpenChat);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('openChatbot', handleOpenChat);
    };
  }, []);

  // Auto scroll to bottom
  useEffect(() => {
    if (messagesEndRef.current && isOpen && !isMinimized) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, typing, isOpen, isMinimized]);

  const quickQuestions = [
    { question: "How to donate?", icon: <Heart className="h-4 w-4" /> },
    { question: "Become a volunteer?", icon: <Users className="h-4 w-4" /> },
    { question: "Programs overview?", icon: <Globe className="h-4 w-4" /> },
    { question: "Contact information?", icon: <HelpCircle className="h-4 w-4" /> },
  ];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: message,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setMessage('');
    setTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const responses = [
        "Thank you for your question! Let me help you with that.",
        "Great question! Here's what I can tell you...",
        "I'd be happy to help with that!",
        "Let me provide you with the information you need."
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const botMessage = {
        id: messages.length + 2,
        text: randomResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
      setTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const handleQuickQuestion = (question) => {
    const userMessage = {
      id: messages.length + 1,
      text: question,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setTyping(true);

    setTimeout(() => {
      const responses = {
        "How to donate?": "You can donate through our secure M-Pesa STK Push system on the Donate page. Simply click 'Donate Now' in the navigation! 💙",
        "Become a volunteer?": "We'd love to have you join our volunteer team! Visit the Volunteer page to see current opportunities and sign up. 🤝",
        "Programs overview?": "We run 5 main programs: Education, Healthcare, Sustainability, Children's Welfare, and Community Development. Visit the Programs page for details! 🌟",
        "Contact information?": "You can reach us at +254 785  262 817 or info@lightscare.org. Our office is at KVDA Plaza, Eldoret, Kenya. 📞"
      };
      
      const botMessage = {
        id: messages.length + 2,
        text: responses[question] || "I can help you with that! Please visit the relevant page for more information.",
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
      setTyping(false);
    }, 1000);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          className="group relative bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-full shadow-2xl hover:shadow-blue-500/30 hover:scale-110 transition-all duration-300"
        >
          <MessageCircle className="h-6 w-6" />
          
          {/* Online Status Indicator */}
          <div className="absolute -top-1 -right-1">
            <div className="relative">
              <div className={`absolute animate-ping h-3 w-3 ${isOnline ? 'bg-green-400' : 'bg-gray-400'} rounded-full`}></div>
              <div className={`relative h-3 w-3 ${isOnline ? 'bg-green-500' : 'bg-gray-500'} rounded-full border-2 border-white`}></div>
            </div>
          </div>
          
          {/* Tooltip */}
          <div className="absolute right-full top-1/2 transform -translate-y-1/2 mr-3 hidden group-hover:block">
            <div className="bg-gray-900 text-white text-sm font-medium px-3 py-2 rounded-lg whitespace-nowrap shadow-lg">
              Chat with our AI Assistant
            </div>
            <div className="absolute top-1/2 left-full transform -translate-y-1/2">
              <div className="w-0 h-0 border-t-4 border-b-4 border-l-4 border-transparent border-l-gray-900"></div>
            </div>
          </div>
        </button>
      </div>

      {/* Chat Interface */}
      {isOpen && (
        <div className={`fixed z-50 ${isMinimized ? 'bottom-6 right-24' : 'bottom-24 right-6'}`}>
          {/* Chat Window */}
          <div className={`bg-white rounded-2xl shadow-2xl border border-blue-100 overflow-hidden transition-all duration-300 ${
            isMinimized ? 'w-80' : 'w-96'
          }`}>
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="p-2 bg-white/20 backdrop-blur-sm rounded-full">
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                  <div className={`absolute -bottom-1 -right-1 h-3 w-3 ${isOnline ? 'bg-green-400' : 'bg-gray-400'} rounded-full border-2 border-blue-600`}></div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">LightsCare Assistant</h3>
                  <div className="flex items-center space-x-2">
                    <div className={`h-2 w-2 rounded-full ${isOnline ? 'bg-green-400' : 'bg-gray-400'}`}></div>
                    <span className="text-sm text-blue-200">
                      {isOnline ? 'Online • AI Assistant' : 'Offline • Try again later'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
                >
                  {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Chat Body - Hidden when minimized */}
            {!isMinimized && (
              <>
                {/* Welcome Message */}
                <div className="p-4 bg-gradient-to-r from-blue-50 to-amber-50 border-b border-blue-100">
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full">
                      <Sparkles className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Hi there! 👋</h4>
                      <p className="text-sm text-gray-600">
                        I'm here to help you learn about LightsCare Foundation and how you can make a difference.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Questions */}
                <div className="p-4 border-b border-blue-100">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Quick questions:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {quickQuestions.map((item, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuickQuestion(item.question)}
                        className="p-3 bg-gray-50 hover:bg-blue-50 rounded-lg text-left transition-colors group"
                      >
                        <div className="flex items-center space-x-2 mb-1">
                          <div className="p-1 bg-blue-100 text-blue-600 rounded">
                            {item.icon}
                          </div>
                          <span className="text-xs font-medium text-gray-900">{item.question}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="h-80 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[80%] rounded-2xl p-3 ${
                        msg.sender === 'user' 
                          ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-br-none' 
                          : 'bg-gray-100 text-gray-900 rounded-bl-none'
                      }`}>
                        <div className="flex items-start space-x-2">
                          {msg.sender === 'bot' && (
                            <div className="p-1 bg-blue-100 rounded-full flex-shrink-0">
                              <Bot className="h-3 w-3 text-blue-600" />
                            </div>
                          )}
                          <p className="text-sm">{msg.text}</p>
                          {msg.sender === 'user' && (
                            <div className="p-1 bg-white/20 rounded-full flex-shrink-0">
                              <User className="h-3 w-3 text-white" />
                            </div>
                          )}
                        </div>
                        <div className={`text-xs mt-2 ${msg.sender === 'user' ? 'text-blue-200' : 'text-gray-500'}`}>
                          {formatTime(msg.timestamp)}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Typing Indicator */}
                  {typing && (
                    <div className="flex justify-start">
                      <div className="bg-gray-100 text-gray-900 rounded-2xl rounded-bl-none p-3 max-w-[80%]">
                        <div className="flex items-center space-x-2">
                          <div className="p-1 bg-blue-100 rounded-full">
                            <Bot className="h-3 w-3 text-blue-600" />
                          </div>
                          <div className="flex space-x-1">
                            <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                            <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                            <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Chat Input */}
                <div className="border-t border-blue-100 p-4">
                  <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                    <button type="button" className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                      <Paperclip className="h-5 w-5" />
                    </button>
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type your message here..."
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        disabled={!isOnline}
                      />
                      {!isOnline && (
                        <div className="absolute inset-0 bg-gray-50/80 backdrop-blur-sm rounded-xl flex items-center justify-center">
                          <span className="text-sm text-gray-500">Assistant is offline</span>
                        </div>
                      )}
                    </div>
                    <button
                      type="submit"
                      disabled={!message.trim() || !isOnline}
                      className={`p-3 rounded-xl ${
                        !message.trim() || !isOnline
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800'
                      }`}
                    >
                      <Send className="h-5 w-5" />
                    </button>
                  </form>
                </div>

                {/* Footer */}
                <div className="border-t border-blue-100 p-3 bg-gray-50">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-3 w-3" />
                      <span>AI responses may take a moment</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className={`h-2 w-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                      <span>{isOnline ? 'Online' : 'Offline'}</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* SiteChatify Integration */}
      <div id="sitechatify-widget-container" className="hidden">
        {/* SiteChatify widget will load here */}
      </div>
    </>
  );
};

export default Chatbot;