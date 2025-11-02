import React, { useState } from 'react';
import { Building2, Users, HeartPulse, TrendingUp, Mail, Phone, Building, User, Send } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CorporateWellness = () => {
  const [formData, setFormData] = useState({
    company_name: '',
    contact_name: '',
    contact_email: '',
    phone: '',
    services_interested: [],
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const services = [
    { id: 'assessment', label: 'Mental Health Assessment' },
    { id: 'group', label: 'Group Meditation Sessions' },
    { id: 'crisis', label: 'Crisis Intervention Support' },
    { id: 'training', label: 'Manager Training Programs' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/corporate/inquiries`, {
        ...formData,
        id: `inquiry_${Date.now()}`,
        timestamp: new Date().toISOString()
      });
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting inquiry:', error);
      alert('Error submitting form. Please try again.');
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 gradient-text" style={{ fontFamily: 'Cinzel Display' }} data-testid="corporate-title">
            Corporate Wellness
          </h1>
          <p className="text-lg text-white/70">Transform your workplace with holistic wellness programs</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-8">
            <div className="glass p-8 rounded-2xl">
              <Building2 className="w-12 h-12 text-[#00FFC6] mb-4" />
              <h3 className="text-2xl font-semibold mb-3" style={{ fontFamily: 'Cinzel Display' }}>Why Choose Nirvaha?</h3>
              <p className="text-white/70 mb-6">We bring ancient wisdom into modern workplaces, creating sustainable wellness programs that boost productivity and employee satisfaction.</p>
              <ul className="space-y-3">
                {[
                  'Reduce workplace stress by 60%',
                  'Improve team collaboration',
                  'Increase employee retention',
                  'Boost overall productivity'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#00FFC6] rounded-full" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Users, label: 'Team Sessions', count: '500+' },
                { icon: HeartPulse, label: 'Lives Improved', count: '10K+' },
                { icon: TrendingUp, label: 'Success Rate', count: '98%' },
                { icon: Building2, label: 'Companies', count: '200+' }
              ].map((stat, index) => (
                <div key={index} className="glass p-6 rounded-xl text-center">
                  <stat.icon className="w-8 h-8 text-[#00FFC6] mx-auto mb-2" />
                  <div className="text-2xl font-bold gradient-text">{stat.count}</div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-8 rounded-2xl">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[#00FFC6]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-[#00FFC6]" />
                </div>
                <h3 className="text-2xl font-semibold mb-2" style={{ fontFamily: 'Cinzel Display' }}>Thank You!</h3>
                <p className="text-white/70">We will contact you within 24 hours to discuss your wellness program.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} data-testid="corporate-form">
                <h3 className="text-2xl font-semibold mb-6" style={{ fontFamily: 'Cinzel Display' }}>Start Your Journey</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Company Name *</label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                      <input type="text" required value={formData.company_name} onChange={(e) => setFormData({...formData, company_name: e.target.value})} className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#00FFC6] focus:ring-2 focus:ring-[#00FFC6]/20 outline-none text-white" data-testid="company-name" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Contact Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                      <input type="text" required value={formData.contact_name} onChange={(e) => setFormData({...formData, contact_name: e.target.value})} className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#00FFC6] focus:ring-2 focus:ring-[#00FFC6]/20 outline-none text-white" data-testid="contact-name" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                      <input type="email" required value={formData.contact_email} onChange={(e) => setFormData({...formData, contact_email: e.target.value})} className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#00FFC6] focus:ring-2 focus:ring-[#00FFC6]/20 outline-none text-white" data-testid="contact-email" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                      <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#00FFC6] focus:ring-2 focus:ring-[#00FFC6]/20 outline-none text-white" data-testid="phone" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Services Interested In</label>
                    <div className="space-y-2">
                      {services.map((service) => (
                        <label key={service.id} className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" value={service.id} checked={formData.services_interested.includes(service.id)} onChange={(e) => {
                            const newServices = e.target.checked ? [...formData.services_interested, service.id] : formData.services_interested.filter(s => s !== service.id);
                            setFormData({...formData, services_interested: newServices});
                          }} className="w-4 h-4" />
                          <span className="text-sm">{service.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea rows="4" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#00FFC6] focus:ring-2 focus:ring-[#00FFC6]/20 outline-none text-white resize-none" data-testid="message" />
                  </div>

                  <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2" data-testid="submit-button">
                    <span>Submit Inquiry</span>
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CorporateWellness;
