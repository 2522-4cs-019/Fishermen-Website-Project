import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Phone, ArrowLeft, AlertTriangle, Radio, CheckCircle, LifeBuoy } from 'lucide-react';
import FishingMap from '../components/FishingMap';

const Safety = () => {
  const navigate = useNavigate();
  const [sosActive, setSosActive] = useState(false);

  const handleSOS = () => {
    setSosActive(true);
    // In a real app, this would send GPS coords to the backend
    setTimeout(() => {
        alert("SOS SIGNAL SENT! \nLocation: 24.86° N, 67.00° E\nNotified: PMSA & Coast Guard");
        setSosActive(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 pb-24 transition-colors duration-300">

      {/* 1. Header */}
      <div className="bg-red-600 dark:bg-red-900 text-white p-6 rounded-b-3xl shadow-lg relative overflow-hidden transition-colors">
        <button onClick={() => navigate('/')} className="absolute top-6 left-4 z-20 bg-black/20 p-2 rounded-full hover:bg-black/30 transition-colors">
            <ArrowLeft size={20} />
        </button>
        <div className="relative z-10 text-center mt-2">
            <Shield size={48} className="mx-auto mb-2 opacity-90" />
            <h1 className="text-2xl font-bold">Maritime Safety</h1>
            <p className="text-red-100 text-sm">Navigation & Emergency Response</p>
        </div>

        {/* Animated Background Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-4 border-white/10 rounded-full animate-ping"></div>
      </div>

      <div className="p-6 space-y-6">

        {/* 2. EMERGENCY SOS BUTTON */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-red-100 dark:border-red-900/30 text-center transition-colors">
            <h2 className="font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center justify-center gap-2">
                <Radio className="text-red-500 animate-pulse" /> Emergency Distress
            </h2>
            <button
                onClick={handleSOS}
                className={`w-full h-24 rounded-2xl font-bold text-xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 ${
                    sosActive
                    ? 'bg-gray-800 dark:bg-black text-white cursor-wait'
                    : 'bg-red-600 dark:bg-red-700 text-white hover:bg-red-700 dark:hover:bg-red-600'
                }`}
            >
                {sosActive ? 'SENDING SIGNAL...' : 'PRESS FOR SOS'}
            </button>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
                *Only use in case of boat failure, medical emergency, or piracy.
            </p>
        </div>

        {/* 3. FISHING ZONES & RESTRICTED AREAS MAP */}
        <div>
            <div className="flex items-center gap-2 mb-3 px-1">
                <AlertTriangle size={20} className="text-orange-500" />
                <h3 className="font-bold text-gray-700 dark:text-gray-200">Navigation Zones</h3>
            </div>
            {/* The Map Component Lives Here Now */}
            <div className="border-4 border-white dark:border-slate-700 rounded-2xl overflow-hidden shadow-sm transition-colors">
                <FishingMap />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 px-1">
                Check for <span className="text-red-600 dark:text-red-400 font-bold">Red Zones</span> (Navy/Port) before casting nets.
            </p>
        </div>

        {/* 4. NEW: SAFETY PRECAUTIONS LIST */}
        <div className="bg-blue-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-blue-100 dark:border-slate-700 transition-colors">
            <div className="flex items-center gap-2 mb-4">
                <LifeBuoy className="text-blue-600 dark:text-blue-400" size={20} />
                <h3 className="font-bold text-blue-900 dark:text-blue-100">Captain's Checklist</h3>
            </div>
            <div className="space-y-3">
                {[
                    'Life jackets for all crew members',
                    'Radio & GPS operational check',
                    'Fuel sufficient for return trip',
                    'First aid kit fully stocked'
                ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <CheckCircle size={18} className="text-green-500 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300 text-sm">{item}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* 5. QUICK DIAL CONTACTS */}
        <div>
            <h3 className="font-bold text-gray-700 dark:text-gray-200 mb-3 px-1">Emergency Contacts</h3>
            <div className="grid grid-cols-2 gap-3">
                <a href="tel:1331" className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 flex items-center gap-3 active:bg-gray-50 dark:active:bg-slate-700 transition-colors">
                    <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-full text-green-700 dark:text-green-400"><Phone size={20} /></div>
                    <div>
                        <p className="font-bold text-gray-800 dark:text-gray-100">MSA</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Helpline: 1331</p>
                    </div>
                </a>
                <a href="tel:15" className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 flex items-center gap-3 active:bg-gray-50 dark:active:bg-slate-700 transition-colors">
                    <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full text-blue-700 dark:text-blue-400"><Shield size={20} /></div>
                    <div>
                        <p className="font-bold text-gray-800 dark:text-gray-100">Coast Guard</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Police: 15</p>
                    </div>
                </a>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Safety;