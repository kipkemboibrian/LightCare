import React from 'react';
import { Shield, Lock, Eye, Globe, Database, Users, Mail, Phone } from 'lucide-react';

const Privacy = () => {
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
              <Shield className="h-12 w-12 text-white" />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Privacy <span className="text-amber-300">Policy</span>
            </h1>
            
            <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
              Your privacy is important to us. Learn how we collect, use, and protect your information.
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-8">
              {/* Introduction */}
              <div className="mb-12 text-center">
                <div className="inline-flex p-4 bg-gradient-to-r from-green-100 to-blue-100 rounded-full mb-6">
                  <Lock className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  At LightsCare International, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services.
                </p>
              </div>

              {/* Key Points */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {[
                  {
                    icon: <Eye className="h-8 w-8 text-blue-600" />,
                    title: 'Transparency',
                    description: 'We are transparent about what data we collect and why'
                  },
                  {
                    icon: <Lock className="h-8 w-8 text-green-600" />,
                    title: 'Security',
                    description: 'Your data is protected with industry-standard security measures'
                  },
                  {
                    icon: <Users className="h-8 w-8 text-purple-600" />,
                    title: 'Control',
                    description: 'You have control over your personal information'
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                    <div className="inline-flex p-3 bg-white rounded-full mb-4">
                      {item.icon}
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>

              {/* Policy Sections */}
              <div className="space-y-12">
                {[
                  {
                    title: 'Information We Collect',
                    icon: <Database className="h-6 w-6 text-blue-600" />,
                    content: `We collect information that you voluntarily provide to us, including:

• Personal Information: Name, email address, phone number, mailing address
• Donation Information: Payment details, donation history, giving preferences
• Volunteer Information: Skills, availability, background checks (where required)
• Communication Data: Emails, messages, survey responses
• Technical Data: IP address, browser type, device information, cookies

We may also receive information from third-party services and partners.`
                  },
                  {
                    title: 'How We Use Your Information',
                    icon: <Globe className="h-6 w-6 text-green-600" />,
                    content: `We use your information for legitimate purposes, including:

• Processing donations and providing tax receipts
• Communicating about our programs and impact
• Responding to your inquiries and requests
• Improving our services and user experience
• Complying with legal obligations
• Analyzing usage patterns to enhance our work
• Personalizing your experience with our organization

We never sell your personal information to third parties.`
                  },
                  {
                    title: 'Data Sharing & Disclosure',
                    icon: <Users className="h-6 w-6 text-purple-600" />,
                    content: `We may share your information with:

• Service Providers: Trusted partners who help us operate our services (payment processors, email services)
• Legal Requirements: When required by law or to protect our rights
• Consent: With your explicit consent for specific purposes

All third parties are contractually obligated to protect your information and use it only for the purposes we specify.`
                  },
                  {
                    title: 'Data Security',
                    icon: <Shield className="h-6 w-6 text-red-600" />,
                    content: `We implement appropriate technical and organizational measures to protect your personal information, including:

• Encryption of sensitive data
• Regular security assessments
• Access controls and authentication
• Secure data storage
• Employee training on data protection

While we strive to protect your information, no method of transmission over the Internet is 100% secure.`
                  },
                  {
                    title: 'Your Rights & Choices',
                    icon: <Lock className="h-6 w-6 text-amber-600" />,
                    content: `Depending on your location, you may have the following rights:

• Access: Request a copy of your personal information
• Correction: Request correction of inaccurate information
• Deletion: Request deletion of your personal information
• Restriction: Request restriction of processing
• Portability: Request transfer of your data
• Objection: Object to certain processing activities
• Withdraw Consent: Withdraw consent where processing is based on consent

To exercise these rights, contact us at privacy@lightcare.org.`
                  },
                  {
                    title: 'Cookies & Tracking',
                    icon: <Eye className="h-6 w-6 text-indigo-600" />,
                    content: `We use cookies and similar technologies to:

• Remember your preferences
• Analyze website traffic
• Improve user experience
• Measure the effectiveness of our campaigns

You can control cookies through your browser settings. Note that disabling cookies may affect your experience on our website.`
                  }
                ].map((section, index) => (
                  <div key={index} className="border-b border-gray-200 pb-8 last:border-0">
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

              {/* Children's Privacy */}
              <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-amber-50 rounded-xl border border-blue-100">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Children's Privacy</h4>
                <p className="text-gray-700 mb-4">
                  Our services are not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information.
                </p>
              </div>

              {/* Contact Information */}
              <div className="mt-12 p-6 bg-blue-50 rounded-xl">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Contact Us</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-gray-700 mb-4">
                      If you have questions about this Privacy Policy or our privacy practices, please contact our Data Protection Officer:
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Mail className="h-5 w-5 text-gray-500" />
                        <span>privacy@lightcare.org</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Phone className="h-5 w-5 text-gray-500" />
                        <span>+1 (800) 123-4567</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-700 mb-4">
                      <strong>LightCare International</strong><br />
                      123 Charity Street<br />
                      Eldoret , Kenya 10001<br />
                      United States
                    </p>
                  </div>
                </div>
              </div>

              {/* Policy Updates */}
              <div className="mt-8 text-center">
                <p className="text-gray-600">
                  This Privacy Policy was last updated on December 15, 2024. We may update this policy periodically. Please check this page for the most current version.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;