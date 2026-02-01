import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Fish,
  LogOut,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  ArrowRight,
  Timer,
  Gavel,
  Store,
} from "lucide-react";

// 👇 1. IMPORT CONTEXT
import { useMarket } from "../context/MarketContext";

const BuyerDashboard = ({ user, onLogout }) => {
  // 👇 2. SAFE DESTRUCTURING
  const { auctions = [], placeBid } = useMarket() || {};

  // ⏱️ TIMER STATE
  const [currentTime, setCurrentTime] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Helper: Calculate Time Left
  const getTimeLeft = (endsAt) => {
    if (!endsAt) return "Ended";
    const total = endsAt - currentTime;
    if (total <= 0) return "Ended";

    const m = Math.floor((total / 1000 / 60) % 60);
    const h = Math.floor((total / (1000 * 60 * 60)) % 24);
    return `${h}h ${m}m`;
  };

  // 👇 3. HANDLE BIDDING
  const handleQuickBid = (auctionId, currentBid) => {
    if (placeBid) {
      placeBid(auctionId, currentBid + 500);
    }
  };

  const marketTrends = [
    { name: "Surmai (King Fish)", price: "1,250", change: "+8%", isUp: true },
    { name: "Jumbo Prawns", price: "2,100", change: "-5%", isUp: false },
    { name: "Red Snapper", price: "980", change: "+2%", isUp: true },
  ];

  return (
    <div className="pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-screen bg-gray-50 dark:bg-slate-900">
      {/* 1. BUYER HEADER */}
      <div className="bg-blue-900 dark:bg-blue-950 p-6 rounded-b-[2.5rem] shadow-xl relative overflow-hidden transition-colors">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-5">
          <ShoppingCart size={140} className="text-white" />
        </div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6 pt-2">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg border-2 border-white/20">
                {user?.name?.charAt(0) || "B"}
              </div>
              <div>
                <p className="text-blue-200 text-xs uppercase tracking-wider font-bold">
                  Welcome Back
                </p>
                <h1 className="text-2xl font-bold text-white leading-none">
                  {user?.name || "Buyer"}
                </h1>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="flex flex-col items-center justify-center gap-1 text-[10px] font-bold text-blue-200 hover:text-white transition-colors bg-black/20 hover:bg-black/40 p-2 rounded-lg backdrop-blur-md mr-4"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-4 rounded-2xl border border-blue-400/30 shadow-lg flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase tracking-wider">
                  Hot Deal
                </span>
              </div>
              <p className="text-white font-bold text-lg">Surmai - Grade A+</p>
              <p className="text-blue-100 text-xs">Just landed • Boat #402</p>
            </div>
            <div className="text-right bg-white/10 p-2 rounded-lg backdrop-blur-sm">
              <p className="text-white font-bold text-xl">Rs. 1,200</p>
              <p className="text-blue-100 text-[10px] uppercase">Current Bid</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* 👇 2. LIVE AUCTIONS LIST */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-xl text-gray-800 dark:text-gray-100">
              Live Auctions
            </h3>
            <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full font-bold flex items-center gap-1">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              {auctions?.length || 0} Active
            </span>
          </div>

          <div className="space-y-4">
            {!auctions || auctions.length === 0 ? (
              <p className="text-center text-gray-400 py-8 bg-white dark:bg-slate-800 rounded-2xl border border-dashed">
                No active auctions yet.
              </p>
            ) : (
              auctions.map((item) => {
                const timeLeftStr = getTimeLeft(item.endsAt);
                const isEnded = timeLeftStr === "Ended";

                return (
                  <div
                    key={item.id}
                    className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-md border border-gray-100 dark:border-slate-700 relative overflow-hidden transition-all hover:shadow-lg"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded-xl text-blue-600 dark:text-blue-400">
                          <Fish size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800 dark:text-gray-100">
                            {item.title}
                          </h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Seller: {item.seller}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold ${isEnded ? "bg-gray-100 text-gray-500" : "bg-red-50 text-red-500"}`}
                      >
                        <Timer size={12} />
                        {timeLeftStr}
                      </div>
                    </div>

                    <div className="flex items-end justify-between bg-gray-50 dark:bg-slate-900/50 p-3 rounded-xl">
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">
                          Highest Bid
                        </p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                          Rs {(item.currentBid || 0).toLocaleString()}
                        </p>
                      </div>

                      <button
                        onClick={() =>
                          handleQuickBid(item.id, item.currentBid || 0)
                        }
                        disabled={isEnded}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg shadow-blue-500/30 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Gavel size={16} />
                        {isEnded ? "Closed" : "Bid +500"}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* 👇 3. QUICK ACTIONS (Updated: Analytics -> Live Market) */}
        <div className="grid grid-cols-2 gap-4">
          {/* My Orders Button */}
          <Link
            to="/orders"
            className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center justify-center text-center gap-2 active:scale-95 transition-all group"
          >
            <div className="bg-teal-100 dark:bg-teal-900/50 p-4 rounded-full text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform">
              <ShoppingCart size={28} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 dark:text-white">
                My Orders
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Track deliveries
              </p>
            </div>
          </Link>

          {/* NEW: Go To Auction Button */}
          <Link
            to="/market"
            className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center justify-center text-center gap-2 active:scale-95 transition-all group"
          >
            <div className="bg-indigo-100 dark:bg-indigo-900/50 p-4 rounded-full text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
              <Store size={28} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 dark:text-white">
                Full Market
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                View all items
              </p>
            </div>
          </Link>
        </div>

        {/* 4. MARKET TRENDS */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-gray-700 dark:text-gray-300">
              Market Trends (Today)
            </h3>
            <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold cursor-pointer">
              View Report
            </span>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 divide-y divide-gray-100 dark:divide-slate-700">
            {marketTrends.map((item, index) => (
              <div
                key={index}
                className="p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg ${item.isUp ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}
                  >
                    {item.isUp ? (
                      <TrendingUp size={18} />
                    ) : (
                      <TrendingDown size={18} />
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 dark:text-gray-200 text-sm">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-400">
                      Avg. Rs {item.price}/kg
                    </p>
                  </div>
                </div>
                <span
                  className={`text-sm font-bold ${item.isUp ? "text-green-600" : "text-red-500"}`}
                >
                  {item.change}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;
