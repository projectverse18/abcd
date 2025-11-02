import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../App';
import { Menu, X, Sparkles, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/meditation', label: 'Meditation' },
    { path: '/sound-healing', label: 'Sound Healing' },
    { path: '/zen-chat', label: 'ZenChat' },
    { path: '/discussion', label: 'Community' },
    { path: '/ott', label: 'OTT' },
    { path: '/corporate', label: 'Corporate' },
  ];

  return (
    <nav className="navbar fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <Sparkles className="w-8 h-8 text-[#00FFC6] animate-pulse-glow" />
          <div>
            <h1 className="text-2xl font-bold gradient-text" style={{ fontFamily: 'Cinzel Display' }}>
              NIRVAHA
            </h1>
            <p className="text-xs text-[#A6FF00]" style={{ letterSpacing: '0.15em' }}>
              HARMONY OF MIND
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-[#00FFC6] ${
                location.pathname === link.path ? 'text-[#00FFC6]' : 'text-white/80'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* User Actions */}
        <div className="hidden lg:flex items-center gap-4">
          {user ? (
            <>
              <Link
                to="/dashboard"
                data-testid="dashboard-link"
                className="flex items-center gap-2 px-4 py-2 rounded-full glass hover:bg-white/10 transition-colors"
              >
                <User className="w-4 h-4" />
                <span className="text-sm">{user.name || user.email}</span>
              </Link>
              <button
                onClick={handleLogout}
                data-testid="logout-button"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm">Logout</span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              data-testid="login-link"
              className="btn-primary"
            >
              Get Started
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white"
          data-testid="mobile-menu-button"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 glass border-t border-white/10 py-4">
          <div className="flex flex-col gap-4 px-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-sm font-medium transition-colors hover:text-[#00FFC6] ${
                  location.pathname === link.path ? 'text-[#00FFC6]' : 'text-white/80'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium text-white/80 hover:text-[#00FFC6]"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="text-sm font-medium text-red-400 hover:text-red-300 text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="btn-primary inline-block text-center"
              >
                Get Started
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;