import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';

// Components
import BottomNav from './components/BottomNav';

// Pages
import HomePage from './pages/Home';
import Market from './pages/Market';
import LogCatch from './pages/LogCatch';
import Weather from './pages/Weather';
import Safety from './pages/Safety';
import Auth from './pages/Auth'; // Using Auth page for login
import AdminDashboard from './pages/AdminDashboard';
import Orders from './pages/Orders';
import KarachiFisheriesInfo from './pages/KarachiFisheriesInfo';
import Solutions from './pages/Solutions';
import NotFound from './pages/NotFound';

// Context
import { MarketProvider } from './context/MarketContext';

const App = () => {
  // 🌓 THEME STATE
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  // USER STATE
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('mahiUser');
    return saved ? JSON.parse(saved) : null;
  });

  // Toggle Function
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // LOGIN & LOGOUT HANDLERS
  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('mahiUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      setUser(null);
      localStorage.removeItem('mahiUser');
      // No need to window.location.href, Router will redirect via state change
    }
  };

  // 🚨 FIX: Remove the early "if (!user) return <Auth />"
  // We need the Router to render so the public Info page is accessible.

  return (
    <div className={darkMode ? 'dark' : ''}>
      <Router>
        {/* Main Wrapper */}
        <div className="font-sans text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-slate-900 min-h-screen flex flex-col transition-colors duration-300">

          {/* 🌓 FLOATING TOGGLE BUTTON */}
          <button
            onClick={toggleTheme}
            className="fixed top-4 right-4 z-[60] bg-white/80 dark:bg-slate-800/80 backdrop-blur p-2 rounded-full shadow-lg border border-gray-200 dark:border-slate-700 text-gray-800 dark:text-yellow-400 active:scale-95 transition-all"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <div className="flex-1">
            <MarketProvider>
              <Routes>

                {/* 🟢 PUBLIC ROUTES (Accessible without login) */}
                <Route path="/fisheries-info" element={<KarachiFisheriesInfo />} />
                <Route path="/solutions" element={<Solutions />} />

                {/* Login Route: Redirects to Home if already logged in */}
                <Route path="/login" element={!user ? <Auth onLogin={handleLogin} /> : <Navigate to="/" />} />

                {/* 🔒 PROTECTED ROUTES (Redirect to Info Page or Login if not user) */}
                <Route
                  path="/"
                  element={
                    user ? (
                      user.role === 'admin'
                        ? <AdminDashboard onLogout={handleLogout} />
                        : <HomePage user={user} onLogout={handleLogout} />
                    ) : (
                      // Redirect unauthenticated users to the Info Page instead of Login
                      <Navigate to="/fisheries-info" />
                    )
                  }
                />

                <Route path="/market" element={user ? <Market user={user} /> : <Navigate to="/login" />} />
                <Route path="/log" element={user ? <LogCatch user={user} /> : <Navigate to="/login" />} />
                <Route path="/weather" element={user ? <Weather /> : <Navigate to="/login" />} />
                <Route path="/safety" element={user ? <Safety /> : <Navigate to="/login" />} />
                <Route path="/orders" element={user ? <Orders /> : <Navigate to="/login" />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </MarketProvider>
          </div>

          {/* 👇 BOTTOM NAV (Only show if Logged In & Not Admin) */}
          {user && user.role !== 'admin' && <BottomNav user={user} />}


        </div>
      </Router>
    </div>
  );
};

export default App;