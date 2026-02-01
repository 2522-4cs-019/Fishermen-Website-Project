// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import {
//   Wind, Anchor, ShoppingCart, Fish, TrendingUp, Plus,
//   Clock, DollarSign, Waves, Sun,
//   Thermometer, LogOut
// } from 'lucide-react';

// const Home = ({ user }) => {
//   const isSeller = user.role === 'seller';
//   const [weather, setWeather] = useState(null);
//   const [loadingWeather, setLoadingWeather] = useState(true);

//   // Mock Stats
//   const [stats] = useState({
//     earnings: 45000,
//     pending: 12500,
//     trips: 4
//   });

//   // Fetch Weather (Mocked)
//   useEffect(() => {
//     setTimeout(() => {
//         setWeather({
//             temp: 28,
//             feelsLike: 32,
//             windSpeed: 18,
//             windDir: 'SW',
//             waveHeight: 1.2,
//             conditionCode: 1,
//             isDangerous: false
//         });
//         setLoadingWeather(false);
//     }, 1000);
//   }, []);

//   // 🔴 FIXED LOGOUT FUNCTION
//   const handleLogout = () => {
//     if(window.confirm("Are you sure you want to logout?")) {
//         // 1. DELETE USER FROM MEMORY
//         localStorage.removeItem('mahiUser');

//         // 2. RELOAD TO TRIGGER AUTH PAGE
//         window.location.reload();
//     }
//   };

//   const getWeatherIcon = (code) => <Sun size={32} className="text-yellow-400" />;

//   const ShipBadge = () => (
//     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.9 5.8 2.8 8"/><path d="M5 10l9-4 9 4"/><path d="M14 6L10 6L12 2L14 6Z"/></svg>
//   );

//   // ---------------------------------------------------------
//   // 🎣 SELLER / CAPTAIN DASHBOARD
//   // ---------------------------------------------------------
//   if (isSeller) {
//     return (
//       <div className="pb-24">

//         {/* Header Section (Weather) */}
//         <div className={`text-white p-6 rounded-b-3xl shadow-lg relative overflow-hidden transition-colors duration-500 pb-12 ${weather?.isDangerous ? 'bg-red-900' : 'bg-blue-900 dark:bg-blue-950'}`}>

//           <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-10"><Anchor size={150} /></div>

//           <div className="relative z-10 flex justify-between items-start mb-6">
//             <div>
//               {/* Top Row: Live Status + Logout */}
//               <div className="flex items-center gap-3 mb-2">
//                 <div className="flex items-center gap-2">
//                     <span className="bg-red-500 animate-pulse w-2 h-2 rounded-full"></span>
//                     <p className="text-blue-200 text-xs font-bold uppercase tracking-wider">LIVE</p>
//                 </div>
//                 {/* 🔴 LOGOUT BUTTON */}
//                 <button
//                     onClick={handleLogout}
//                     className="flex items-center gap-1 text-[10px] font-bold bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded-lg border border-white/10 transition-colors cursor-pointer"
//                 >
//                     <LogOut size={10} /> Logout
//                 </button>
//               </div>

//               <h1 className="text-3xl font-bold text-white">Salam, Captain {user.name.split(' ')[0]}</h1>
//               <div className="flex items-center gap-2 mt-1 text-blue-200 text-sm">
//                 <ShipBadge />
//                 <span>{user.boatName || 'Al-Madina'}</span>
//               </div>
//             </div>

//             {/* Weather Icon Box */}
//             <div className="flex flex-col items-center justify-center h-16 w-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl">
//                {loadingWeather ? <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div> : getWeatherIcon(1)}
//                {!loadingWeather && <span className="text-sm font-bold mt-1">{weather?.temp}°C</span>}
//             </div>
//           </div>

//           {/* Weather Grid */}
//           {!loadingWeather && weather && (
//             <div className="grid grid-cols-3 gap-2">
//                 <div className="bg-black/20 p-3 rounded-xl backdrop-blur-sm border border-white/10 text-center">
//                     <div className="flex justify-center mb-1 text-blue-300"><Wind size={20} /></div>
//                     <p className="text-xs text-blue-100 uppercase">Wind</p>
//                     <p className="font-bold text-sm text-white">{weather.windSpeed} <span className="text-[10px]">km/h</span></p>
//                 </div>
//                 <div className="bg-black/20 p-3 rounded-xl backdrop-blur-sm border border-white/10 text-center">
//                     <div className="flex justify-center mb-1 text-teal-300"><Waves size={20} /></div>
//                     <p className="text-xs text-blue-100 uppercase">Waves</p>
//                     <p className="font-bold text-sm text-white">{weather.waveHeight} <span className="text-[10px]">m</span></p>
//                 </div>
//                 <div className="bg-black/20 p-3 rounded-xl backdrop-blur-sm border border-white/10 text-center">
//                     <div className="flex justify-center mb-1 text-yellow-300"><Thermometer size={20} /></div>
//                     <p className="text-xs text-blue-100 uppercase">Feels</p>
//                     <p className="font-bold text-sm text-white">{weather.feelsLike}°</p>
//                 </div>
//             </div>
//           )}
//         </div>

//         <div className="p-6 -mt-6 relative z-20 space-y-6">

//           {/* Earnings Stats */}
//           <div className="grid grid-cols-2 gap-4">
//             <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 transition-colors">
//                 <div className="flex items-center gap-2 text-green-600 dark:text-green-400 mb-2">
//                     <DollarSign size={18} />
//                     <span className="text-xs font-bold uppercase">Weekly</span>
//                 </div>
//                 <p className="text-2xl font-bold text-gray-800 dark:text-white">Rs. {stats.earnings.toLocaleString()}</p>
//             </div>
//             <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 transition-colors">
//                 <div className="flex items-center gap-2 text-orange-500 dark:text-orange-400 mb-2">
//                     <Clock size={18} />
//                     <span className="text-xs font-bold uppercase">Pending</span>
//                 </div>
//                 <p className="text-2xl font-bold text-gray-800 dark:text-white">Rs. {stats.pending.toLocaleString()}</p>
//             </div>
//           </div>

//           {/* MAIN ACTION: Log Catch */}
//           <Link to="/log" className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-500 text-white p-6 rounded-2xl shadow-xl flex items-center justify-between active:scale-95 transition-all">
//             <div className="relative z-10">
//                 <h3 className="text-xl font-bold mb-1">Log New Catch</h3>
//                 <p className="text-blue-100 text-sm">Upload photos & start auction</p>
//             </div>
//             <div className="bg-white/20 p-3 rounded-full relative z-10">
//                 <Plus size={32} />
//             </div>
//             {/* Background pattern */}
//             <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-10 translate-x-10"></div>
//           </Link>

//           {/* Quick Tools */}
//           <div>
//             <h3 className="font-bold text-gray-700 dark:text-gray-300 mb-3 transition-colors">Tools & Safety</h3>
//             <div className="grid grid-cols-3 gap-3">
//                 <Link to="/market" className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center gap-2 text-center active:bg-gray-50 dark:active:bg-slate-700 transition-colors">
//                     <TrendingUp size={24} className="text-blue-600 dark:text-blue-400" />
//                     <span className="text-xs font-bold text-gray-600 dark:text-gray-300">My Auction</span>
//                 </Link>
//                 <Link to="/weather" className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center gap-2 text-center active:bg-gray-50 dark:active:bg-slate-700 transition-colors">
//                     <Wind size={24} className="text-teal-500 dark:text-teal-400" />
//                     <span className="text-xs font-bold text-gray-600 dark:text-gray-300">Forecast</span>
//                 </Link>
//                 <Link to="/safety" className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center gap-2 text-center active:bg-gray-50 dark:active:bg-slate-700 transition-colors">
//                     <Anchor size={24} className="text-red-500 dark:text-red-400" />
//                     <span className="text-xs font-bold text-gray-600 dark:text-gray-300">SOS</span>
//                 </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ---------------------------------------------------------
//   // 🛒 BUYER / MARKET DASHBOARD
//   // ---------------------------------------------------------
//   return (
//     <div className="pb-24">
//         {/* Buyer Header */}
//         <div className="bg-blue-900 dark:bg-blue-950 p-6 rounded-b-3xl shadow-lg relative overflow-hidden transition-colors">
//             <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-5"><ShoppingCart size={140} /></div>

//             <div className="relative z-10">
//                 <div className="flex justify-between items-start mb-4">
//                     <div>
//                         <h1 className="text-3xl font-bold text-white mb-1">Fresh Market</h1>
//                         <p className="text-blue-200">Karachi Harbour Auction</p>
//                     </div>
//                     {/* 🔴 LOGOUT BUTTON (BUYER) */}
//                     <button
//                         onClick={handleLogout}
//                         className="flex items-center gap-1 text-[10px] font-bold bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-xl border border-white/10 transition-colors cursor-pointer"
//                     >
//                         <LogOut size={14} />
//                     </button>
//                 </div>

//                 <div className="mt-6 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-center justify-between">
//                     <div>
//                         <p className="text-blue-200 text-xs font-bold uppercase">Today's Best Deal</p>
//                         <p className="text-white font-bold text-lg">Surmai - Grade A</p>
//                     </div>
//                     <div className="text-right">
//                         <p className="text-green-300 font-bold text-xl">Rs. 1,200</p>
//                         <p className="text-blue-200 text-xs">per kg</p>
//                     </div>
//                 </div>
//             </div>
//         </div>

//         <div className="p-6 space-y-6">
//             {/* Quick Actions */}
//             <div className="grid grid-cols-2 gap-4">
//                 <Link to="/market" className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center justify-center text-center gap-2 active:scale-95 transition-all">
//                     <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-full text-blue-600 dark:text-blue-400">
//                         <Fish size={24} />
//                     </div>
//                     <div>
//                         <h3 className="font-bold text-gray-800 dark:text-white">Live Auction</h3>
//                         <p className="text-xs text-gray-500 dark:text-gray-400">Bid on fresh catch</p>
//                     </div>
//                 </Link>
//                 <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center justify-center text-center gap-2 opacity-50">
//                     <div className="bg-green-100 dark:bg-green-900/50 p-3 rounded-full text-green-600 dark:text-green-400">
//                         <ShoppingCart size={24} />
//                     </div>
//                     <div>
//                         <h3 className="font-bold text-gray-800 dark:text-white">My Orders</h3>
//                         <p className="text-xs text-gray-500 dark:text-gray-400">Track deliveries</p>
//                     </div>
//                 </div>
//             </div>

//             {/* Trending Categories */}
//             <div>
//                 <h3 className="font-bold text-gray-700 dark:text-gray-300 mb-3">Popular Today</h3>
//                 <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
//                     {['Surmai', 'Prawns', 'Heera', 'Pomfret'].map((fish, i) => (
//                         <div key={i} className="bg-white dark:bg-slate-800 px-5 py-3 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 whitespace-nowrap text-gray-700 dark:text-gray-200 font-bold">
//                             {fish}
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     </div>
//   );
// };

// export default Home;

import React from 'react';
import SellerDashboard from './SellerDashboard';
import BuyerDashboard from './BuyerDashboard';
import AdminDashboard from './AdminDashboard'; // 👈 Import this (Create file below)

const Home = ({ user, onLogout }) => {
  // 1. Check for Admin
  if (user.role === 'admin') {
    return <AdminDashboard user={user} onLogout={onLogout} />;
  }

  // 2. Check for Seller
  if (user.role === 'seller') {
    return <SellerDashboard user={user} onLogout={onLogout} />;
  }

  // 3. Default to Buyer (Customers)
  return <BuyerDashboard user={user} onLogout={onLogout} />;
};

export default Home;