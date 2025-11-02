import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Brain, Sparkles, Play, Users, Zap, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroRef = useRef(null);
  const servicesRef = useRef(null);

  useEffect(() => {
    // Hero animation
    gsap.from('.hero-content', {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out'
    });

    // Services cards animation
    gsap.from('.service-card', {
      scrollTrigger: {
        trigger: '.services-section',
        start: 'top 80%',
      },
      opacity: 0,
      y: 60,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power3.out'
    });
  }, []);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient"
        data-testid="hero-section"
      >
        {/* Animated Orb Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#00FFC6] rounded-full opacity-20 blur-3xl animate-pulse-glow" />
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#1ED5A6] rounded-full opacity-10 blur-3xl animate-float" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center hero-content">
          <div className="mb-6 inline-block">
            <Sparkles className="w-16 h-16 text-[#00FFC6] mx-auto animate-pulse-glow" />
          </div>
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 gradient-text"
            style={{ fontFamily: 'Cinzel Display' }}
            data-testid="hero-title"
          >
            NIRVAHA
          </h1>
          <p className="text-xl sm:text-2xl text-[#A6FF00] mb-4" style={{ letterSpacing: '0.15em' }}>
            Ancient Spiritual Wellness
          </p>
          <p className="text-3xl sm:text-4xl font-semibold mb-8 text-white">
            Harmony of Mind
          </p>
          <p className="text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Blending Ancient Indian Wisdom with Modern AI and Healing Technologies
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/login" data-testid="start-journey-button" className="btn-primary">
              Start Your Journey
            </Link>
            <Link to="/services" data-testid="explore-services-button" className="btn-secondary">
              Explore Services
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#00FFC6] rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-[#00FFC6] rounded-full" />
          </div>
        </div>
      </section>

      {/* Your Healing Journey Section */}
      <section className="py-20 px-6 watermark-om" data-testid="healing-journey-section">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl sm:text-5xl font-bold mb-4 gradient-text"
              style={{ fontFamily: 'Cinzel Display' }}
            >
              Your Healing Journey
            </h2>
            <p className="text-lg text-white/70">Concerns We Address</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: 'Stress & Anxiety',
                description: 'Find peace through ancient meditation and modern mindfulness techniques',
              },
              {
                icon: Brain,
                title: 'Self-Love & Healing',
                description: 'Discover your inner strength and embrace wholeness',
              },
              {
                icon: Sparkles,
                title: 'Spiritual Growth',
                description: 'Connect with your higher self through sacred wisdom',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="glass p-8 rounded-2xl card-hover relative overflow-hidden group"
                data-testid={`journey-card-${index}`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00FFC6] opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity" />
                <item.icon className="w-12 h-12 text-[#00FFC6] mb-4" />
                <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'Cinzel Display' }}>
                  {item.title}
                </h3>
                <p className="text-white/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section ref={servicesRef} className="services-section py-20 px-6 bg-[#0F1515]" data-testid="services-section">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl sm:text-5xl font-bold mb-4 gradient-text"
              style={{ fontFamily: 'Cinzel Display' }}
            >
              Our Services
            </h2>
            <p className="text-lg text-white/70">Experience Holistic Wellness</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Brain, title: 'Meditation', link: '/meditation', color: '#00FFC6' },
              { icon: Zap, title: 'Sound Healing', link: '/sound-healing', color: '#1ED5A6' },
              { icon: Sparkles, title: 'ZenChat AI', link: '/zen-chat', color: '#A6FF00' },
              { icon: Users, title: 'Community', link: '/discussion', color: '#00FFC6' },
            ].map((service, index) => (
              <Link
                key={index}
                to={service.link}
                className="service-card glass p-6 rounded-xl card-hover group relative overflow-hidden"
                data-testid={`service-card-${index}`}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity"
                  style={{ background: `radial-gradient(circle, ${service.color} 0%, transparent 70%)` }}
                />
                <service.icon className="w-10 h-10 mb-4" style={{ color: service.color }} />
                <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                <ArrowRight className="w-5 h-5 text-white/50 group-hover:text-[#00FFC6] group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6" data-testid="cta-section">
        <div className="max-w-4xl mx-auto text-center glass p-12 rounded-3xl glow-teal">
          <h2
            className="text-3xl sm:text-4xl font-bold mb-6"
            style={{ fontFamily: 'Cinzel Display' }}
          >
            Begin Your Transformation Today
          </h2>
          <p className="text-lg text-white/70 mb-8">
            Join thousands on the path to inner peace and spiritual awakening
          </p>
          <Link to="/login" data-testid="join-community-button" className="btn-primary">
            Join Our Community
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;