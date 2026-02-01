import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Camera, MapPin, Anchor, ArrowLeft, Upload,
  DollarSign, Scale, Tag, CheckCircle, Award,
  Calculator, Info, AlertCircle // Added new icons
} from 'lucide-react';

// 👇 1. IMPORT THE CONTEXT HOOK
import { useMarket } from '../context/MarketContext';

const LogCatch = ({ user }) => {
  const navigate = useNavigate();

  // 👇 2. GET THE ADD FUNCTION FROM CONTEXT
  const { addAuction } = useMarket();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // 🐟 DATA: Current Market Rates (Mapped to your Select Options)
  const marketRates = {
    'Tuna': 1500,        // Yellowfin Tuna
    'Mackerel': 600,     // King Mackerel
    'Pomfret': 2200,     // Silver Pomfret
    'Snapper': 1200,     // Red Snapper
    'Barramundi': 900,   // Barramundi
    'Grouper': 1100,     // Grouper
    'Croaker': 450,      // Croaker
    'Sardine': 200,      // Sardines
    'Catfish': 150,      // Catfish
    'Lobster': 3500,     // Lobster
    'TigerPrawn': 2800,  // Tiger Prawns
    'JumboShrimp': 2500, // Jumbo Shrimp
    'Crab': 800,         // Blue Crab
    'Squid': 700         // Squid
  };

  // Form State
  const [formData, setFormData] = useState({
    fishType: '',
    grade: 'A', // Default Grade
    weight: '',
    price: '',
    description: '',
    image: null
  });

  // 🧮 CALCULATION STATE
  const [recommendedPrice, setRecommendedPrice] = useState(0);
  const [marketNote, setMarketNote] = useState('');

  // ⚙️ AUTOMATIC PRICE CALCULATOR
  useEffect(() => {
    const { fishType, weight } = formData;

    if (fishType && weight && marketRates[fishType]) {
      const baseRate = marketRates[fishType];
      const weightNum = parseFloat(weight);

      if (!isNaN(weightNum) && weightNum > 0) {
        let total = baseRate * weightNum;

        // 🗓️ Weekend Surge Logic (Sat/Sun)
        const today = new Date().getDay();
        const isWeekend = today === 0 || today === 6;

        if (isWeekend) {
            total = total * 1.10; // +10% on weekends
            setMarketNote('Weekend surge! +10% demand.');
        } else {
            setMarketNote('Standard weekday rates.');
        }

        // Adjust for Grade
        if (formData.grade === 'A+') total *= 1.2;
        if (formData.grade === 'B') total *= 0.9;
        if (formData.grade === 'C') total *= 0.75;

        setRecommendedPrice(Math.round(total));
      }
    } else {
      setRecommendedPrice(0);
      setMarketNote('');
    }
  }, [formData.fishType, formData.weight, formData.grade]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      // 👇 3. ADD TO CONTEXT (Include the calculated deadline)
      addAuction({
        ...formData,
        endsAt: Date.now() + 7200000 // Automatically set 2 hour timer
      }, user?.name);

      setLoading(false);
      setSuccess(true);

      // Redirect after success
      setTimeout(() => {
        navigate('/market');
      }, 1500);
    }, 1500);
  };

  // Helper for Grade Selection
  const GradeButton = ({ grade, label, color }) => (
    <button
        type="button"
        onClick={() => setFormData({ ...formData, grade })}
        className={`flex-1 py-2 px-1 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1
            ${formData.grade === grade
                ? `bg-${color}-100 dark:bg-${color}-900/40 border-${color}-500 text-${color}-700 dark:text-${color}-400 shadow-sm scale-105`
                : 'bg-white dark:bg-slate-700/50 border-gray-200 dark:border-slate-600 text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-slate-700'}
        `}
    >
        <span className="text-sm">{grade}</span>
        <span className="text-[10px] font-normal opacity-80">{label}</span>
    </button>
  );

  if (success) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-slate-900 p-6 animate-in fade-in zoom-in">
        <div className="bg-green-100 dark:bg-green-900/30 p-6 rounded-full mb-6">
            <CheckCircle size={64} className="text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Auction Live!</h2>
        <p className="text-gray-500 dark:text-gray-400 text-center">Your catch has been listed on the market.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 pb-24 transition-colors">

      {/* 1. DARK HEADER */}
      <div className="bg-blue-900 dark:bg-blue-950 px-6 pt-8 pb-12 rounded-b-[2.5rem] shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-4">
            <Anchor size={120} className="text-white" />
        </div>

        <div className="relative z-10 flex items-center gap-4 text-white">
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold">New Auction</h1>
            <p className="text-blue-200 text-sm">Fill details to start bidding</p>
          </div>
        </div>
      </div>

      {/* Form Container */}
      <div className="px-6 -mt-6 relative z-20">
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* IMAGE UPLOAD CARD */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
            <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 dark:border-slate-600 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors bg-gray-50 dark:bg-slate-900/50">
                {formData.image ? (
                    <img src={formData.image} alt="Preview" className="h-full w-full object-cover rounded-xl" />
                ) : (
                    <div className="flex flex-col items-center justify-center pt-5 pb-6 text-gray-400 dark:text-gray-500">
                        <Camera size={32} className="mb-2" />
                        <p className="text-xs font-bold">Tap to take photo</p>
                    </div>
                )}
                <input type="file" className="hidden" accept="image/*" capture="environment" onChange={handleImageChange} required />
            </label>
          </div>

          {/* DETAILS CARD */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 space-y-4">

            {/* 1. EXPANDED SPECIES LIST */}
            <div>
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase ml-1 mb-1 block">Catch Type</label>
                <div className="relative">
                    <Tag className="absolute left-4 top-3.5 text-gray-400" size={18} />
                    <select
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-xl text-gray-800 dark:text-white appearance-none focus:outline-blue-500 font-medium"
                        value={formData.fishType}
                        onChange={(e) => setFormData({...formData, fishType: e.target.value})}
                        required
                    >
                        <option value="" disabled>Select Species...</option>
                        <optgroup label="Premium Fish">
                            <option value="Tuna">Yellowfin Tuna (Ahi)</option>
                            <option value="Mackerel">King Mackerel (Surmai)</option>
                            <option value="Pomfret">Silver Pomfret (Paplet)</option>
                            <option value="Snapper">Red Snapper (Heera)</option>
                            <option value="Barramundi">Barramundi (Dangri)</option>
                        </optgroup>
                        <optgroup label="Common Fish">
                            <option value="Grouper">Grouper (Gissar)</option>
                            <option value="Croaker">Croaker (Mushka)</option>
                            <option value="Sardine">Sardines</option>
                            <option value="Catfish">Catfish</option>
                        </optgroup>
                        <optgroup label="Crustaceans & Others">
                            <option value="Lobster">Lobster</option>
                            <option value="TigerPrawn">Tiger Prawns</option>
                            <option value="JumboShrimp">Jumbo Shrimp</option>
                            <option value="Crab">Blue Crab</option>
                            <option value="Squid">Squid/Calamari</option>
                        </optgroup>
                    </select>
                </div>
            </div>

            {/* 2. QUALITY GRADE */}
            <div>
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase ml-1 mb-1 flex items-center gap-1">
                    <Award size={12} /> Quality Grade
                </label>
                <div className="flex gap-2">
                    <GradeButton grade="A+" label="Export" color="green" />
                    <GradeButton grade="A" label="Premium" color="blue" />
                    <GradeButton grade="B" label="Standard" color="yellow" />
                    <GradeButton grade="C" label="Low" color="gray" />
                </div>
            </div>

            {/* 3. WEIGHT INPUT */}
            <div>
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase ml-1 mb-1 block">Weight (kg)</label>
                <div className="relative">
                    <Scale className="absolute left-4 top-3.5 text-gray-400" size={18} />
                    <input
                        type="number"
                        placeholder="0"
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-xl text-gray-800 dark:text-white focus:outline-blue-500 font-medium"
                        value={formData.weight}
                        onChange={(e) => setFormData({...formData, weight: e.target.value})}
                        required
                    />
                </div>
            </div>

            {/* 📢 4. SMART PRICE CALCULATOR BOX */}
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800/30">
                <div className="flex items-start gap-3">
                    <Calculator className="text-blue-600 dark:text-blue-400 mt-1" size={20} />
                    <div>
                        <h3 className="font-bold text-gray-800 dark:text-white text-sm">Recommended Price</h3>

                        {recommendedPrice > 0 ? (
                            <div className="animate-in zoom-in duration-300">
                                    <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                                    Rs {recommendedPrice.toLocaleString()}
                                    </p>
                                    <p className="text-xs font-bold text-green-600 flex items-center gap-1 mt-1">
                                    <Info size={12} /> {marketNote}
                                    </p>
                            </div>
                        ) : (
                            <p className="text-xs text-gray-400 italic">Enter type & weight to calculate.</p>
                        )}
                    </div>
                </div>
            </div>

            {/* 5. PRICE INPUT */}
            <div>
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase ml-1 mb-1 block">Start Price</label>
                <div className="relative">
                    <DollarSign className="absolute left-4 top-3.5 text-gray-400" size={18} />
                    <input
                        type="number"
                        placeholder={recommendedPrice > 0 ? `${recommendedPrice}` : "0"}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-600 rounded-xl text-gray-800 dark:text-white focus:outline-blue-500 font-medium"
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                        required
                    />
                </div>
                {/* Price Deviation Warning */}
                {recommendedPrice > 0 && formData.price && Math.abs(formData.price - recommendedPrice) > recommendedPrice * 0.2 && (
                    <p className="text-xs text-orange-500 flex items-center gap-1 font-bold mt-2 animate-pulse">
                        <AlertCircle size={12} /> Price varies significantly from market rate.
                    </p>
                )}
            </div>

          </div>

          {/* Location Badge */}
          <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500 justify-center py-2">
            <MapPin size={14} />
            <span>Location tagged: 24.8607° N, 66.99° E</span>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-800 to-blue-600 hover:from-blue-900 hover:to-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transform active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
                <>Processing...</>
            ) : (
                <>
                    <Upload size={20} /> Start Auction
                </>
            )}
          </button>

        </form>
      </div>
    </div>
  );
};

export default LogCatch;