import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Zap, MessageCircle, Users, Heart, Book, Building2, PlayCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Brain,
      title: 'Meditation Practices',
      description: 'Guided meditation sessions including Mudra, Sound, and breathwork techniques',
      features: ['Guided Sessions', 'Timer Tools', 'Progress Tracking'],
      link: '/meditation',
      color: '#00FFC6'
    },
    {
      icon: Zap,
      title: 'Sound Healing',
      description: 'Experience transformative healing frequencies from ancient Solfeggio scales',
      features: ['432Hz - 852Hz', 'Visual Waveforms', 'Session History'],
      link: '/sound-healing',
      color: '#1ED5A6'
    },
    {
      icon: MessageCircle,
      title: 'ZenChat AI Companion',
      description: 'AI-powered spiritual guidance combining ancient wisdom with modern technology',
      features: ['24/7 Support', 'Personalized Guidance', 'Conversation History'],
      link: '/zen-chat',
      color: '#A6FF00'
    },
    {
      icon: Users,
      title: 'Discussion Rooms',
      description: 'Connect with a mindful community sharing healing experiences',
      features: ['Group Sessions', 'Topic Rooms', 'Safe Space'],
      link: '/discussion',
      color: '#00FFC6'
    },
    {
      icon: Building2,
      title: 'Corporate Wellness',
      description: 'Comprehensive workplace mental health and wellness programs',
      features: ['Team Sessions', 'Crisis Support', 'Manager Training'],
      link: '/corporate',
      color: '#1ED5A6'
    },
    {
      icon: PlayCircle,
      title: 'Content Library',
      description: 'Access curated blogs, documentaries, and wellness series',
      features: ['Educational Content', 'Guided Videos', 'Expert Articles'],
      link: '/ott',
      color: '#A6FF00'
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1
            className="text-4xl sm:text-6xl font-bold mb-6 gradient-text"
            style={{ fontFamily: 'Cinzel Display' }}
            data-testid="services-title"
          >
            Our Services
          </h1>
          <p className="text-lg sm:text-xl text-white/70 max-w-3xl mx-auto">
            Holistic wellness solutions blending ancient wisdom with modern technology
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass p-8 rounded-2xl card-hover relative overflow-hidden group"
              data-testid={`service-${index}`}
            >
              {/* Background glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity"
                style={{ background: `radial-gradient(circle at 50% 50%, ${service.color} 0%, transparent 70%)` }}
              />

              {/* Icon */}
              <div className="relative z-10">
                <service.icon className="w-14 h-14 mb-6" style={{ color: service.color }} />
                
                {/* Title */}
                <h3
                  className="text-2xl font-bold mb-4"
                  style={{ fontFamily: 'Cinzel Display' }}
                >
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-white/70 mb-6">
                  {service.description}
                </p>
                
                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-white/60">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: service.color }} />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                {/* Link */}
                <Link
                  to={service.link}
                  className="inline-flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all"
                  style={{ color: service.color }}
                >
                  Explore <span>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 glass p-12 rounded-3xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold gradient-text mb-2" style={{ fontFamily: 'Cinzel Display' }}>10K+</div>
              <p className="text-white/60">Active Members</p>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2" style={{ fontFamily: 'Cinzel Display' }}>50K+</div>
              <p className="text-white/60">Sessions Completed</p>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2" style={{ fontFamily: 'Cinzel Display' }}>98%</div>
              <p className="text-white/60">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;