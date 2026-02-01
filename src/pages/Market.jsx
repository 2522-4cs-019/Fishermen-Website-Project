import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, Gavel, Clock, ArrowUpRight, DollarSign, XCircle, CheckCircle } from 'lucide-react';
import { useMarket } from '../context/MarketContext'; // 👈 IMPORT CONTEXT

const Market = ({ user }) => {
  // 👇 Get Global State & Functions
  const { items, placeBid, endAuction } = useMarket();

  const [loading, setLoading] = useState(true);

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [gradeFilter, setGradeFilter] = useState('All');

  // Stats
  const [marketRates, setMarketRates] = useState([]);

  // Calculate Rates whenever 'items' changes
  useEffect(() => {
    if (items.length > 0) {
        calculateMarketRates(items);
        setLoading(false);
    }
  }, [items]);

  const calculateMarketRates = (data) => {
    const rates = {};
    data.forEach(item => {
        if (!rates[item.fishType]) rates[item.fishType] = { total: 0, count: 0 };
        rates[item.fishType].total += Number(item.currentBid || item.price);
        rates[item.fishType].count += 1;
    });
    const formattedRates = Object.keys(rates).map(key => ({
        fish: key,
        avg: Math.round(rates[key].total / rates[key].count)
    }));
    setMarketRates(formattedRates);
  };

  // 🔴 ACTION: End Auction (Seller Only)
  const handleEndAuction = (id) => {
    if (window.confirm("Are you sure you want to end this auction now? The highest bidder will win.")) {
        endAuction(id); // 👈 Calls Context function
        alert("Auction Ended Successfully!");
    }
  };

  // 🟢 ACTION: Place Bid (Buyer Only)
  const handleBid = (id, currentAmount) => {
    const bidAmount = prompt(`Current Bid is Rs. ${currentAmount}. Enter your bid:`, currentAmount + 50);
    if (bidAmount && Number(bidAmount) > currentAmount) {
        placeBid(id, bidAmount); // 👈 Calls Context function
        alert('Bid Placed Successfully!');
    } else if (bidAmount) {
        alert("Bid must be higher than current amount.");
    }
  };

  // 🔎 FILTER LOGIC
  const filteredListings = items.filter(item => {
    // 1. If Seller, only show THEIR items
    if (user.role === 'seller') {
        // In a real app, check user.id === item.sellerId
        // For demo, we filter by name or if we just added it from LogCatch
        if (item.seller !== 'Ali Fisherman' && item.seller !== user.name) return false;
    }

    // 2. Normal filters
    const matchesSearch = item.fishType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || item.fishType.includes(categoryFilter);
    const matchesGrade = gradeFilter === 'All' || item.grade === gradeFilter;

    return matchesSearch && matchesCategory && matchesGrade;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 pb-24 transition-colors duration-300">

      {/* HEADER: Changes based on Role */}
      <div className={`${user.role === 'seller' ? 'bg-indigo-900 dark:bg-indigo-950' : 'bg-blue-900 dark:bg-blue-950'} text-white p-6 rounded-b-3xl shadow-lg transition-colors`}>
        <div className="flex justify-between items-start mb-4">
            <div>
                <h1 className="text-2xl font-bold mb-1">
                    {user.role === 'seller' ? "My Auctions" : "Live Auction"}
                </h1>
                <p className="text-blue-200 text-sm">
                    {user.role === 'seller' ? "Manage your active listings" : "Find and bid on fresh catch"}
                </p>
            </div>
            {user.role === 'seller' && (
                <div className="bg-white/10 px-3 py-1 rounded-full text-xs font-bold border border-white/20">
                    Seller Mode
                </div>
            )}
        </div>

        {/* Market Ticker */}
        <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/10">
            <div className="flex items-center gap-2 mb-2">
                <TrendingUp size={16} className="text-green-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-blue-100">Avg Auction Rates</span>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                {marketRates.map((rate, idx) => (
                    <div key={idx} className="bg-black/20 px-3 py-2 rounded-lg min-w-[100px] border border-white/5 flex-shrink-0">
                        <p className="text-xs text-gray-300 mb-1">{rate.fish}</p>
                        <p className="font-bold text-lg text-white">Rs. {rate.avg}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>

      <div className="p-6 -mt-2">

        {/* FILTERS */}
        <div className="flex flex-col gap-3 mb-6">
            <div className="relative">
                <Search className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <input
                    type="text"
                    placeholder={user.role === 'seller' ? "Search your listings..." : "Search fish..."}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white shadow-sm focus:outline-blue-500 transition-colors"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Grade Filter */}
            <div className="flex gap-2">
                <select
                    className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm bg-white dark:bg-slate-800 dark:text-white font-bold text-gray-600 text-sm transition-colors"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                >
                    <option value="All">All Species</option>
                    <option value="Surmai">Surmai</option>
                    <option value="Heera">Heera</option>
                    <option value="Prawns">Prawns</option>
                    <option value="Tuna">Tuna</option>
                </select>
                <select
                    className="w-1/3 px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm bg-white dark:bg-slate-800 dark:text-white font-bold text-gray-600 text-sm text-center transition-colors"
                    value={gradeFilter}
                    onChange={(e) => setGradeFilter(e.target.value)}
                >
                    <option value="All">Grade</option>
                    <option value="A+">A+</option>
                    <option value="A">A</option>
                    <option value="B">B</option>
                </select>
            </div>
        </div>

        {/* LISTINGS */}
        {loading ? <p className="text-center text-gray-500 dark:text-gray-400">Loading...</p> : (
            <div className="grid gap-4">
                {filteredListings.length === 0 ? (
                    <div className="text-center py-10 text-gray-400">
                        {user.role === 'seller' ? "You have no active auctions." : "No fish found matching your filters."}
                    </div>
                ) : (
                    filteredListings.map((item) => (
                        <div key={item.id} className={`bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-slate-700 flex gap-4 relative overflow-hidden transition-colors ${item.status === 'ended' ? 'opacity-75 grayscale' : ''}`}>

                            {/* Grade Badge */}
                            <div className={`absolute top-0 right-0 text-white text-xs font-bold px-3 py-1 rounded-bl-xl ${
                                item.grade === 'A+' ? 'bg-green-600' :
                                item.grade === 'A' ? 'bg-blue-600' : 'bg-yellow-500'
                            }`}>
                                Grade {item.grade}
                            </div>

                            <div className="w-24 h-24 bg-gray-100 dark:bg-slate-700 rounded-xl flex-shrink-0 overflow-hidden">
                                {item.image ? (
                                    <img src={item.image} alt={item.fishType} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">No Img</div>
                                )}
                            </div>

                            <div className="flex-1">
                                <div className="flex justify-between items-start pr-16">
                                    <h3 className="font-bold text-gray-800 dark:text-gray-100 text-lg">{item.fishType}</h3>
                                </div>

                                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3 mt-1">
                                    <span className="font-bold bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded text-gray-700 dark:text-gray-300">{item.weight} kg</span>
                                    {item.status === 'ended' ? (
                                        <span className="text-red-600 font-bold flex items-center gap-1"><XCircle size={14}/> Ended</span>
                                    ) : (
                                        <span className="text-green-600 dark:text-green-400 flex items-center gap-1 font-mono bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded">
                                            <Clock size={14} /> {item.timeLeft}
                                        </span>
                                    )}
                                </div>

                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase">Highest Bid</p>
                                        <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">Rs. {Number(item.currentBid).toLocaleString()}</p>
                                    </div>

                                    {/* BUTTON LOGIC */}
                                    {user.role === 'buyer' ? (
                                        <button
                                            onClick={() => handleBid(item.id, item.currentBid)}
                                            disabled={item.status === 'ended'}
                                            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-1 shadow-md active:scale-95 transition-transform"
                                        >
                                            <Gavel size={16} /> Bid
                                        </button>
                                    ) : (
                                        // SELLER BUTTON: END AUCTION
                                        item.status === 'active' ? (
                                            <button
                                                onClick={() => handleEndAuction(item.id)}
                                                className="bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-700 dark:text-red-400 px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-1 border border-red-200 dark:border-red-800 transition-colors"
                                            >
                                                <XCircle size={16} /> End Now
                                            </button>
                                        ) : (
                                            <div className="text-green-600 dark:text-green-400 font-bold text-sm flex items-center gap-1">
                                                <CheckCircle size={16} /> Sold
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        )}

      </div>
    </div>
  );
};

export default Market;