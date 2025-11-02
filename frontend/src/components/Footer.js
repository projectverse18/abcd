import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, MapPin, Phone, Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-[#0A0F0F] border-t border-white/10 py-12 mt-20">
      {/* Animated dots background */}
      <div className="footer-dots">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="footer-dot"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-[#00FFC6]" />
              <h3 className="text-xl font-bold gradient-text" style={{ fontFamily: 'Cinzel Display' }}>
                NIRVAHA
              </h3>
            </div>
            <p className="text-sm text-white/60">
              Ancient Spiritual Wellness - Harmony of Mind
            </p>
            <div className="flex items-center gap-2 mt-4 text-[#00FFC6]">
              <Heart className="w-4 h-4" />
              <span className="text-xs">Transforming Lives Daily</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-[#00FFC6]">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><Link to="/services" className="hover:text-[#00FFC6] transition-colors">Services</Link></li>
              <li><Link to="/meditation" className="hover:text-[#00FFC6] transition-colors">Meditation</Link></li>
              <li><Link to="/zen-chat" className="hover:text-[#00FFC6] transition-colors">ZenChat AI</Link></li>
              <li><Link to="/ott" className="hover:text-[#00FFC6] transition-colors">Content Library</Link></li>
            </ul>
          </div>

          {/* Corporate */}
          <div>
            <h4 className="font-semibold mb-4 text-[#00FFC6]">Corporate</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><Link to="/corporate" className="hover:text-[#00FFC6] transition-colors">Wellness Programs</Link></li>
              <li><Link to="/corporate" className="hover:text-[#00FFC6] transition-colors">Team Sessions</Link></li>
              <li><Link to="/corporate" className="hover:text-[#00FFC6] transition-colors">Crisis Support</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-[#00FFC6]">Connect</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>hello@nirvaha.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Global Reach</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © 2025 Nirvaha. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-white/40">
            <Link to="#" className="hover:text-[#00FFC6] transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-[#00FFC6] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;