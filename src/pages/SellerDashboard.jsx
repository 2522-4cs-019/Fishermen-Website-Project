import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Wind, Anchor, TrendingUp, Plus, Clock, DollarSign,
  Waves, Sun, Thermometer, LogOut, Timer, Fish
} from 'lucide-react';

// 👇 1. IMPORT CONTEXT
import { useMarket } from '../context/MarketContext';

const SellerDashboard = ({ user, onLogout }) => {
  // 👇 2. GET DATA FROM CONTEXT
  // We get the global 'auctions' list. In a real app, you'd filter by user.id
  const { auctions } = useMarket();

  const [weather, setWeather] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(true);

  // ⏱️ STATE: TIME SYNCHRONIZATION
  // Instead of storing "seconds left", we store "Current System Time".
  // This allows us to compare (Auction End Time - System Time) dynamically.
  const [currentTime, setCurrentTime] = useState(Date.now());

  // 👇 3. MERGE MOCK DATA WITH CONTEXT DATA
  // This ensures you see demo items + the new items you just added in LogCatch
  const [localListings, setLocalListings] = useState([
    {
        id: 402,
        title: 'Yellowfin Tuna (80kg)',
        endsAt: Date.now() + 5445000, // Ends in ~1.5 hours
        currentBid: 45000
    },
    {
        id: 403,
        title: 'Red Snapper Lot (50kg)',
        endsAt: Date.now() + 3600000, // Ends in ~1 hour
        currentBid: 28500
    }
  ]);

  // Combine Context Auctions + Local Mock Data
  // We filter to ensure we show the ones from LogCatch
  const displayListings = [...((auctions || []).filter(a => a.seller === user?.name)), ...localListings];

  // Mock Stats
  const [stats] = useState({
    earnings: 45000,
    pending: 12500,
    trips: 4
  });

  // 🔄 4. MASTER CLOCK (The Heartbeat)
  // This runs every second and updates 'currentTime'.
  // It forces the page to re-render the timers without modifying the data.
  useEffect(() => {
    const timerInterval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(timerInterval);
  }, []);

  // 🧮 HELPER: Calculate Time Remaining
  const getTimeLeft = (endsAt) => {
    const total = Date.parse(new Date(endsAt)) - currentTime; // Support both Date objects and timestamps
    if (isNaN(total)) {
        // Fallback for raw timestamps
        const rawDiff = endsAt - currentTime;
        if (rawDiff <= 0) return { text: "Ended", isEnded: true };
        return calculateUnits(rawDiff);
    }

    if (total <= 0) return { text: "Ended", isEnded: true };
    return calculateUnits(total);
  };

  const calculateUnits = (ms) => {
    const seconds = Math.floor((ms / 1000) % 60);
    const minutes = Math.floor((ms / 1000 / 60) % 60);
    const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
    return {
        text: `${hours}h ${minutes}m ${String(seconds).padStart(2, '0')}s`,
        isEnded: false,
        rawSeconds: ms / 1000
    };
  };

  // 🧪 Helper: Simulate Adding a New Listing
  const simulateNewListing = () => {
    const newId = Math.floor(Math.random() * 1000);
    const newListing = {
        id: newId,
        title: `Fresh Catch Batch #${newId}`,
        endsAt: Date.now() + 7200000, // Ends in exactly 2 hours
        currentBid: 15000,
        seller: user?.name
    };
    setLocalListings(prev => [newListing, ...prev]);
  };

  // Fetch Weather (Mocked)
  useEffect(() => {
    const timer = setTimeout(() => {
        setWeather({
            temp: 28,
            feelsLike: 32,
            windSpeed: 18,
            windDir: 'SW',
            waveHeight: 1.2,
            conditionCode: 1,
            isDangerous: false
        });
        setLoadingWeather(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const getWeatherIcon = () => <Sun size={32} className="text-yellow-400" />;

  const ShipBadge = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.9 5.8 2.8 8"/><path d="M5 10l9-4 9 4"/><path d="M14 6L10 6L12 2L14 6Z"/></svg>
  );

  return (
    <div className="pb-24 min-h-screen bg-gray-50 dark:bg-slate-900">

      {/* Header Section */}
      <div className={`text-white p-6 rounded-b-3xl shadow-lg relative overflow-hidden transition-colors duration-500 pb-12 ${weather?.isDangerous ? 'bg-red-900' : 'bg-blue-900 dark:bg-blue-950'}`}>

        {/* Background Decor */}
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-10"><Anchor size={150} /></div>

        {/* Top Row: Logout & Weather */}
        <div className="relative z-10 flex justify-between items-start mb-6 pt-4">
          <div>
            <button
                onClick={onLogout}
                className="flex items-center gap-2 text-xs font-bold bg-white/10 hover:bg-white/20 text-blue-100 px-3 py-2 rounded-full border border-white/10 transition-colors cursor-pointer mb-4 backdrop-blur-md"
            >
                <LogOut size={14} /> <span>Log Out</span>
            </button>

            <h1 className="text-3xl font-bold text-white">Salam, {user?.name?.split(' ')[0]}</h1>

            <div className="flex items-center gap-2 mt-1 text-blue-200 text-sm">
              <ShipBadge />
              <span>{user?.boatName || 'Al-Madina'}</span>
              <span className="mx-1">•</span>
              <div className="flex items-center gap-1">
                 <span className="bg-green-500 animate-pulse w-2 h-2 rounded-full"></span>
                 <span className="text-[10px] uppercase tracking-wider font-bold">Online</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center h-16 w-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl">
              {loadingWeather ? <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div> : getWeatherIcon()}
              {!loadingWeather && <span className="text-sm font-bold mt-1">{weather?.temp}°C</span>}
          </div>
        </div>

        {/* Weather Details Grid */}
        {!loadingWeather && weather && (
          <div className="grid grid-cols-3 gap-2">
              <div className="bg-black/20 p-3 rounded-xl backdrop-blur-sm border border-white/10 text-center">
                  <div className="flex justify-center mb-1 text-blue-300"><Wind size={20} /></div>
                  <p className="text-xs text-blue-100 uppercase">Wind</p>
                  <p className="font-bold text-sm text-white">{weather.windSpeed} <span className="text-[10px]">km/h</span></p>
              </div>
              <div className="bg-black/20 p-3 rounded-xl backdrop-blur-sm border border-white/10 text-center">
                  <div className="flex justify-center mb-1 text-teal-300"><Waves size={20} /></div>
                  <p className="text-xs text-blue-100 uppercase">Waves</p>
                  <p className="font-bold text-sm text-white">{weather.waveHeight} <span className="text-[10px]">m</span></p>
              </div>
              <div className="bg-black/20 p-3 rounded-xl backdrop-blur-sm border border-white/10 text-center">
                  <div className="flex justify-center mb-1 text-yellow-300"><Thermometer size={20} /></div>
                  <p className="text-xs text-blue-100 uppercase">Feels</p>
                  <p className="font-bold text-sm text-white">{weather.feelsLike}°</p>
              </div>
          </div>
        )}
      </div>

      <div className="p-6 -mt-6 relative z-20 space-y-6">

        {/* 2. ACTIVE AUCTIONS LIST */}
        <div>
            <div className="flex justify-between items-center mb-3 px-1">
                <h3 className="font-bold text-gray-700 dark:text-gray-300">Active Listings</h3>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-bold">{displayListings.length} Live</span>
            </div>

            <div className="space-y-3">
                {displayListings.map((item, index) => {
                    // ⏱️ CALCULATE TIME PER ITEM
                    const timeData = getTimeLeft(item.endsAt);
                    const isUrgent = !timeData.isEnded && timeData.rawSeconds < 300; // Less than 5 mins

                    return (
                        <div key={item.id || index} className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-md border border-gray-100 dark:border-slate-700 flex items-center justify-between relative overflow-hidden animate-in slide-in-from-bottom-2 duration-500">

                           {/* Left accent border */}
                           <div className={`absolute left-0 top-0 bottom-0 w-1 ${timeData.isEnded ? 'bg-gray-300' : 'bg-blue-500'}`}></div>

                           <div>
                              <div className={`flex items-center gap-2 mb-1 ${isUrgent ? 'text-red-500 animate-pulse' : 'text-blue-600 dark:text-blue-400'}`}>
                                 <Timer size={16} />
                                 <span className="text-xs font-bold uppercase tracking-wide">
                                    {timeData.isEnded ? "Auction Ended" : isUrgent ? "Ending Soon!" : "Ending In"}
                                 </span>
                              </div>

                              {/* Timer Display */}
                              <p className={`text-2xl font-mono font-bold tracking-tight ${timeData.isEnded ? 'text-gray-400' : 'text-gray-900 dark:text-white'}`}>
                                 {timeData.text}
                              </p>

                              <div className="flex items-center gap-2 mt-1">
                                 <Fish size={14} className="text-gray-400" />
                                 <p className="text-xs font-bold text-gray-600 dark:text-gray-300">
                                    {item.fishType || item.title} {/* Handle both Title or FishType */}
                                    {item.weight ? ` (${item.weight}kg)` : ''}
                                 </p>
                              </div>
                           </div>

                           <div className="text-right">
                              <p className="text-xs text-gray-400 uppercase font-bold">Current Bid</p>
                              <p className="font-bold text-lg text-green-600 dark:text-green-400 mb-2">
                                Rs {item.currentBid ? item.currentBid.toLocaleString() : (item.price || 0).toLocaleString()}
                              </p>

                              <Link to="/market" className="inline-block px-4 py-2 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-white text-xs font-bold rounded-lg hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors">
                                 Manage
                              </Link>
                           </div>
                        </div>
                    );
                })}

                {displayListings.length === 0 && (
                    <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-gray-300 dark:border-slate-700">
                        <p className="text-gray-500">No active auctions.</p>
                    </div>
                )}
            </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400 mb-2">
                  <DollarSign size={18} />
                  <span className="text-xs font-bold uppercase">Weekly</span>
              </div>
              <p className="text-xl font-bold text-gray-800 dark:text-white">Rs. {stats.earnings.toLocaleString()}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="flex items-center gap-2 text-orange-500 dark:text-orange-400 mb-2">
                  <Clock size={18} />
                  <span className="text-xs font-bold uppercase">Pending</span>
              </div>
              <p className="text-xl font-bold text-gray-800 dark:text-white">Rs. {stats.pending.toLocaleString()}</p>
          </div>
        </div>

        {/* 3. NEW AUCTION BUTTON */}
        <div className="space-y-3">
            <Link to="/log" className="group relative overflow-hidden bg-gradient-to-r from-blue-800 to-blue-600 dark:from-blue-700 dark:to-blue-900 text-white p-6 rounded-2xl shadow-xl flex items-center justify-between active:scale-95 transition-all">
              <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-1">Start New Auction</h3>
                  <p className="text-blue-200 text-sm">Upload photos & set price</p>
              </div>
              <div className="bg-white/10 p-3 rounded-full relative z-10 border border-white/10">
                  <Plus size={32} />
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
            </Link>

            {/* 👇 TEST BUTTON: Simulates a new listing with Timestamp Logic */}
            <button
                onClick={simulateNewListing}
                className="w-full py-3 rounded-xl border-2 border-dashed border-gray-300 text-gray-400 text-sm font-bold hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors"
            >
                + Test: Simulate New Listing (Demo)
            </button>
        </div>

        {/* Quick Tools */}
        <div>
          <h3 className="font-bold text-gray-700 dark:text-gray-300 mb-3 transition-colors">Quick Access</h3>
          <div className="grid grid-cols-3 gap-3">
              <Link to="/market" className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center gap-2 text-center active:bg-gray-50 dark:active:bg-slate-700 transition-colors hover:border-blue-200">
                  <TrendingUp size={24} className="text-blue-600 dark:text-blue-400" />
                  <span className="text-xs font-bold text-gray-600 dark:text-gray-300">My Bids</span>
              </Link>
              <Link to="/weather" className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center gap-2 text-center active:bg-gray-50 dark:active:bg-slate-700 transition-colors hover:border-blue-200">
                  <Wind size={24} className="text-teal-500 dark:text-teal-400" />
                  <span className="text-xs font-bold text-gray-600 dark:text-gray-300">Forecast</span>
              </Link>
              <Link to="/safety" className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center gap-2 text-center active:bg-gray-50 dark:active:bg-slate-700 transition-colors hover:border-red-200">
                  <Anchor size={24} className="text-red-500 dark:text-red-400" />
                  <span className="text-xs font-bold text-gray-600 dark:text-gray-300">SOS</span>
              </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;