import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Gavel, PlusCircle, CloudSun, Shield, ShoppingCart } from 'lucide-react';

const BottomNav = ({ user }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  // 1. BUYER NAVIGATION (Clean View)
  if (user.role === 'buyer') {
    return (
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 px-12 py-3 flex justify-around items-center z-50 pb-safe transition-colors duration-300">

        <Link to="/" className={`flex flex-col items-center ${isActive('/') ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`}>
          <Home size={26} strokeWidth={isActive('/') ? 2.5 : 2} />
          <span className="text-[10px] font-bold mt-1">Home</span>
        </Link>

        <Link to="/market" className={`flex flex-col items-center ${isActive('/market') ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`}>
          <Gavel size={26} strokeWidth={isActive('/market') ? 2.5 : 2} />
          <span className="text-[10px] font-bold mt-1">Auction</span>
        </Link>

        <Link to="/orders" className={`flex flex-col items-center ${isActive('/orders') ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`}>
          <ShoppingCart size={26} strokeWidth={isActive('/orders') ? 2.5 : 2} />
          <span className="text-[10px] font-bold mt-1">Orders</span>
        </Link>
      </nav>
    );
  }

  // 2. SELLER NAVIGATION (Full View)
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 px-6 py-3 flex justify-between items-center z-50 pb-safe transition-colors duration-300">

      <Link to="/" className={`flex flex-col items-center ${isActive('/') ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`}>
        <Home size={24} strokeWidth={isActive('/') ? 2.5 : 2} />
        <span className="text-[10px] font-bold mt-1">Home</span>
      </Link>

      <Link to="/market" className={`flex flex-col items-center ${isActive('/market') ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`}>
        <Gavel size={24} strokeWidth={isActive('/market') ? 2.5 : 2} />
        <span className="text-[10px] font-bold mt-1">Auction</span>
      </Link>

      <Link to="/log" className="relative -top-5 bg-blue-600 dark:bg-blue-500 text-white p-4 rounded-full shadow-lg border-4 border-gray-50 dark:border-slate-900 flex items-center justify-center transform active:scale-95 transition-transform">
        <PlusCircle size={28} />
      </Link>

      <Link to="/weather" className={`flex flex-col items-center ${isActive('/weather') ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`}>
        <CloudSun size={24} strokeWidth={isActive('/weather') ? 2.5 : 2} />
        <span className="text-[10px] font-bold mt-1">Weather</span>
      </Link>

      <Link to="/safety" className={`flex flex-col items-center ${isActive('/safety') ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`}>
        <Shield size={24} strokeWidth={isActive('/safety') ? 2.5 : 2} />
        <span className="text-[10px] font-bold mt-1">Safety</span>
      </Link>

    </nav>
  );
};

export default BottomNav;