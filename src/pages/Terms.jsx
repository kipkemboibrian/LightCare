import React from 'react';
import { Scale, Shield, FileText, AlertCircle, CheckCircle, Book } from 'lucide-react';

const Terms = () => {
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
              <Scale className="h-12 w-12 text-white" />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Terms of <span className="text-amber-300">Service</span>
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Please read these terms carefully before using our services.
            </p>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-8">
              {/* Last Updated */}
              <div className="mb-8 p-4 bg-blue-50 rounded-xl border border-blue-100">
                <div className="flex items-center space-x-3">
                  <AlertCircle className="h-5 w-5 text-blue-600" />
                  <span className="font-semibold text-blue-700">Last Updated: December 15, 2024</span>
                </div>
              </div>

              {/* Table of Contents */}
              <div className="mb-12">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Book className="h-5 w-5 mr-2" />
                  Table of Contents
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    '1. Acceptance of Terms',
                    '2. Use of Services',
                    '3. User Accounts',
                    '4. Donations & Payments',
                    '5. Intellectual Property',
                    '6. User Content',
                    '7. Privacy',
                    '8. Termination',
                    '9. Disclaimers',
                    '10. Limitation of Liability',
                    '11. Changes to Terms',
                    '12. Contact Information'
                  ].map((item, index) => (
                    <a
                      key={index}
                      href={`#section-${index + 1}`}
                      className="px-4 py-3 bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-600 rounded-lg transition-colors"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </div>

              {/* Terms Sections */}
              <div className="space-y-12">
                {[
                  {
                    id: 'section-1',
                    title: 'Acceptance of Terms',
                    icon: <CheckCircle className="h-6 w-6 text-green-600" />,
                    content: `By accessing and using LightCare International's website, services, and platforms (collectively, the "Services"), you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, you must not use our Services.`
                  },
                  {
                    id: 'section-2',
                    title: 'Use of Services',
                    icon: <FileText className="h-6 w-6 text-blue-600" />,
                    content: `You agree to use our Services only for lawful purposes and in accordance with these Terms. You must not:
• Use our Services in any way that violates any applicable law or regulation
• Engage in any conduct that restricts or inhibits anyone's use of the Services
• Attempt to gain unauthorized access to any part of our Services
• Use our Services to transmit any viruses or malicious code
• Use automated systems to access our Services without permission`
                  },
                  {
                    id: 'section-3',
                    title: 'User Accounts',
                    icon: <Shield className="h-6 w-6 text-purple-600" />,
                    content: `When you create an account with us, you must provide accurate and complete information. You are responsible for:
• Maintaining the confidentiality of your account credentials
• All activities that occur under your account
• Notifying us immediately of any unauthorized access
• Ensuring you have the right to use any payment method associated with your account

We reserve the right to disable any user account at our sole discretion if we believe you have violated these Terms.`
                  },
                  {
                    id: 'section-4',
                    title: 'Donations & Payments',
                    icon: <Scale className="h-6 w-6 text-amber-600" />,
                    content: `All donations made through our Services are voluntary and non-refundable, except as required by law. We use third-party payment processors and are not responsible for any issues arising from their services. You agree to provide accurate payment information and authorize us to charge the designated payment method for your donations.

Tax receipts will be issued for qualifying donations in accordance with applicable laws and our policies.`
                  },
                  {
                    id: 'section-5',
                    title: 'Intellectual Property',
                    icon: <FileText className="h-6 w-6 text-red-600" />,
                    content: `All content, features, and functionality of our Services, including but not limited to text, graphics, logos, images, and software, are owned by LightCare International or our licensors and are protected by international copyright, trademark, and other intellectual property laws.

You may not reproduce, distribute, modify, create derivative works of, publicly display, or commercially exploit any material from our Services without our express written permission.`
                  },
                  {
                    id: 'section-6',
                    title: 'User Content',
                    icon: <FileText className="h-6 w-6 text-green-600" />,
                    content: `By submitting content to our Services (including comments, photos, or other materials), you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and display such content in connection with our charitable activities.

You represent that you own or have the necessary rights to any content you submit and that such content does not violate any third-party rights.`
                  }
                ].map((section, index) => (
                  <div key={section.id} id={section.id} className="scroll-mt-20">
                    <div className="flex items-start space-x-4 mb-4">
                      {section.icon}
                      <h3 className="text-2xl font-bold text-gray-900">{section.title}</h3>
                    </div>
                    <div className="ml-10">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                        {section.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Acceptance Checkbox */}
              <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-amber-50 rounded-xl border border-blue-100">
                <div className="flex items-start space-x-4">
                  <div className="flex items-center h-6">
                    <input
                      type="checkbox"
                      id="terms-acceptance"
                      className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="terms-acceptance" className="text-gray-900 font-medium">
                      I have read and agree to the Terms of Service
                    </label>
                    <p className="text-gray-600 text-sm mt-2">
                      By checking this box, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="mt-8 text-center">
                <p className="text-gray-600">
                  Questions about these terms? Contact us at{' '}
                  <a href="mailto:legal@lightcare.org" className="text-blue-600 hover:text-blue-700 font-medium">
                    legal@lightcare.org
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;