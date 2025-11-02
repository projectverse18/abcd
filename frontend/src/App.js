import React, { createContext, useState, useContext, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import '@/App.css';
import '@/index.css';

// Context for Auth
const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

// Simple Auth Provider (no Firebase)
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for user
    const savedUser = localStorage.getItem('nirvaha_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, name) => {
    const userData = {
      uid: `user_${Date.now()}`,
      email,
      name,
      createdAt: new Date().toISOString()
    };
    setUser(userData);
    localStorage.setItem('nirvaha_user', JSON.stringify(userData));
    return userData;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('nirvaha_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Lazy load pages
const Home = React.lazy(() => import('./pages/Home'));
const Services = React.lazy(() => import('./pages/Services'));
const Meditation = React.lazy(() => import('./pages/Meditation'));
const SoundHealing = React.lazy(() => import('./pages/SoundHealing'));
const ZenChat = React.lazy(() => import('./pages/ZenChat'));
const DiscussionRooms = React.lazy(() => import('./pages/DiscussionRooms'));
const CorporateWellness = React.lazy(() => import('./pages/CorporateWellness'));
const OTT = React.lazy(() => import('./pages/OTT'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Login = React.lazy(() => import('./pages/Login'));
const Navbar = React.lazy(() => import('./components/Navbar'));
const Footer = React.lazy(() => import('./components/Footer'));

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loader"></div>
      </div>
    );
  }
  
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="App min-h-screen">
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="loader"></div>
            </div>
          }>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/services" element={<Services />} />
              <Route path="/meditation" element={
                <ProtectedRoute><Meditation /></ProtectedRoute>
              } />
              <Route path="/sound-healing" element={
                <ProtectedRoute><SoundHealing /></ProtectedRoute>
              } />
              <Route path="/zen-chat" element={
                <ProtectedRoute><ZenChat /></ProtectedRoute>
              } />
              <Route path="/discussion" element={
                <ProtectedRoute><DiscussionRooms /></ProtectedRoute>
              } />
              <Route path="/corporate" element={<CorporateWellness />} />
              <Route path="/ott" element={<OTT />} />
              <Route path="/dashboard" element={
                <ProtectedRoute><Dashboard /></ProtectedRoute>
              } />
            </Routes>
            <Footer />
          </React.Suspense>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;