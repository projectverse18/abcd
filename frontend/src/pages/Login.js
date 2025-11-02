import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { Sparkles, Mail, User, ArrowRight } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Login = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Login locally
      const userData = login(email, name);

      // Create user in backend
      await axios.post(`${API}/users`, {
        uid: userData.uid,
        email: userData.email,
        name: userData.name
      });

      navigate('/dashboard');
    } catch (error) {
      console.error('Login error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-6">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#00FFC6] rounded-full opacity-10 blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#1ED5A6] rounded-full opacity-10 blur-3xl animate-float" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="glass p-8 rounded-3xl glow-teal">
          {/* Header */}
          <div className="text-center mb-8">
            <Sparkles className="w-12 h-12 text-[#00FFC6] mx-auto mb-4 animate-pulse-glow" />
            <h1
              className="text-3xl font-bold mb-2 gradient-text"
              style={{ fontFamily: 'Cinzel Display' }}
              data-testid="login-title"
            >
              Welcome to Nirvaha
            </h1>
            <p className="text-white/70">Begin your journey to inner peace</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6" data-testid="login-form">
            {/* Name Input */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2 text-white/80">
                Your Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                <input
                  type="text"
                  id="name"
                  data-testid="name-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#00FFC6] focus:ring-2 focus:ring-[#00FFC6]/20 outline-none transition-all text-white"
                  placeholder="Enter your name"
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2 text-white/80">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                <input
                  type="email"
                  id="email"
                  data-testid="email-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#00FFC6] focus:ring-2 focus:ring-[#00FFC6]/20 outline-none transition-all text-white"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              data-testid="login-submit-button"
              className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="loader border-2 border-[#0A0F0F] border-t-white w-5 h-5" />
              ) : (
                <>
                  <span>Start Journey</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Info */}
          <div className="mt-6 text-center text-sm text-white/50">
            <p>By continuing, you agree to experience peace and tranquility</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;