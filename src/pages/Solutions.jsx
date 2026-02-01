import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck, Sprout, Droplet, Users,
  ArrowRight, Recycle, Anchor, Sun, Wind
} from 'lucide-react';

const Solutions = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);

  // 🧪 CUSTOM CSS & ANIMATIONS
  const styles = `
    @keyframes float-bubble {
      0% { transform: translateY(0) scale(1); opacity: 0; }
      50% { opacity: 0.6; }
      100% { transform: translateY(-100px) scale(1.5); opacity: 0; }
    }
    @keyframes fill-water {
      0% { background-position: 0% 100%; }
      100% { background-position: 0% 0%; }
    }
    @keyframes spin-slow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .hydro-card {
      background: linear-gradient(to top, rgba(16, 185, 129, 0.1) 50%, rgba(255, 255, 255, 0.05) 50%);
      background-size: 100% 200%;
      background-position: 0% 0%;
      transition: all 0.6s ease-out;
    }
    .hydro-card:hover {
      background-position: 0% 100%;
      box-shadow: 0 0 30px rgba(16, 185, 129, 0.2);
      border-color: rgba(16, 185, 129, 0.5);
    }

    .bubble {
      position: absolute;
      background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8), rgba(255,255,255,0));
      border-radius: 50%;
      animation: float-bubble 4s infinite ease-in;
    }
  `;

  return (
    <div className="min-h-screen bg-[#081018] font-sans text-gray-100 overflow-x-hidden relative selection:bg-emerald-500 selection:text-white">
      <style>{styles}</style>

      {/* 🧼 BUBBLE BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="bubble border border-emerald-500/20"
            style={{
              width: Math.random() * 40 + 10 + 'px',
              height: Math.random() * 40 + 10 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animationDelay: Math.random() * 5 + 's',
              animationDuration: Math.random() * 10 + 5 + 's'
            }}
          />
        ))}
      </div>

      {/* 🧭 NAV */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-6 bg-[#081018]/80 backdrop-blur-md border-b border-emerald-900/30">
        <div className="flex items-center gap-2 text-emerald-400">
          <ShieldCheck size={28} />
          <h1 className="text-xl font-bold tracking-widest uppercase text-white">
            Eco<span className="text-emerald-500">Restore</span>
          </h1>
        </div>
        <button
          onClick={() => navigate('/fisheries-info')}
          className="text-sm text-emerald-400 hover:text-white transition-colors flex items-center gap-2"
        >
          View The Problem <ArrowRight size={14} />
        </button>
      </nav>

      {/* 🌿 HERO SECTION */}
      <header className="relative pt-32 pb-20 px-6 text-center z-10">
        <div className="inline-block p-1 px-3 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-bold tracking-widest mb-6 uppercase">
          Phase 1: Recovery In Progress
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Blueprint for a <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            Living Ocean
          </span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          The crisis in Ibrahim Hyderi is reversible. By combining indigenous knowledge with modern technology, we are mapping the path to restoration.
        </p>
      </header>

      {/* 🛠️ SOLUTION GRID (Hydro-Cards) */}
      <main className="max-w-7xl mx-auto px-6 pb-24 relative z-10">

        {/* TABS */}
        <div className="flex justify-center gap-4 mb-16 flex-wrap">
          {['Pollution Control', 'Sustainable Fishing', 'Water Security'].map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-8 py-3 rounded-full border transition-all duration-300 font-bold ${
                activeTab === index
                ? 'bg-emerald-500 text-black border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                : 'bg-transparent text-gray-400 border-gray-700 hover:border-emerald-500 hover:text-emerald-400'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* CONTENT AREA */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* SOLUTION 1: BIO-REMEDIATION */}
            <div className={`hydro-card p-8 rounded-3xl border border-gray-800 group ${activeTab !== 0 ? 'opacity-40 grayscale blur-[1px]' : 'opacity-100'} transition-all duration-500`}>
                <div className="w-12 h-12 bg-emerald-900/50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Recycle className="text-emerald-400 animate-[spin-slow_10s_linear_infinite]" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Industrial Filtration</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    Mandatory installation of Effluent Treatment Plants (ETPs) in Korangi Industrial Area. Using <strong>Bio-Remediation</strong> algae to naturally absorb heavy metals from the Lyari outflow.
                </p>
                <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[45%]"></div>
                </div>
                <div className="flex justify-between text-xs text-emerald-500 mt-2 font-mono">
                    <span>Implementation</span>
                    <span>45%</span>
                </div>
            </div>

            {/* SOLUTION 2: MANGROVE WALL */}
            <div className={`hydro-card p-8 rounded-3xl border border-gray-800 group ${activeTab !== 0 ? 'opacity-40 grayscale blur-[1px]' : 'opacity-100'} transition-all duration-500`}>
                <div className="w-12 h-12 bg-emerald-900/50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Sprout className="text-emerald-400" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">The Green Wall</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    A massive reforestation project planting <strong>1 Million Mangroves</strong> along the delta. This acts as a natural bio-filter for sewage and restores shrimp breeding grounds.
                </p>
                <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[72%]"></div>
                </div>
                <div className="flex justify-between text-xs text-emerald-500 mt-2 font-mono">
                    <span>Coverage</span>
                    <span>72%</span>
                </div>
            </div>

            {/* SOLUTION 3: SMART NETS */}
            <div className={`hydro-card p-8 rounded-3xl border border-gray-800 group ${activeTab !== 1 ? 'opacity-40 grayscale blur-[1px]' : 'opacity-100'} transition-all duration-500`}>
                <div className="w-12 h-12 bg-cyan-900/50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Anchor className="text-cyan-400" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Smart Nets Policy</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    Banning the deadly 'Bulo' and 'Guja' nets. Subsidizing <strong>Square-Mesh Nets</strong> that allow juvenile fish to escape, ensuring the population can reproduce.
                </p>
                <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-400 w-[30%]"></div>
                </div>
                <div className="flex justify-between text-xs text-cyan-400 mt-2 font-mono">
                    <span>Adoption</span>
                    <span>30%</span>
                </div>
            </div>

             {/* SOLUTION 4: AQUACULTURE */}
             <div className={`hydro-card p-8 rounded-3xl border border-gray-800 group ${activeTab !== 1 ? 'opacity-40 grayscale blur-[1px]' : 'opacity-100'} transition-all duration-500`}>
                <div className="w-12 h-12 bg-cyan-900/50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Users className="text-cyan-400" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Community Aquaculture</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    Shifting pressure off the wild ocean by training fishermen in <strong>Shrimp Farming</strong> within controlled inland ponds near the coast.
                </p>
                <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-400 w-[15%]"></div>
                </div>
                <div className="flex justify-between text-xs text-cyan-400 mt-2 font-mono">
                    <span>Training</span>
                    <span>15%</span>
                </div>
            </div>

            {/* SOLUTION 5: SOLAR DESALINATION */}
            <div className={`hydro-card p-8 rounded-3xl border border-gray-800 group ${activeTab !== 2 ? 'opacity-40 grayscale blur-[1px]' : 'opacity-100'} transition-all duration-500`}>
                <div className="w-12 h-12 bg-blue-900/50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Sun className="text-blue-400 animate-[spin-slow_20s_linear_infinite]" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Solar Desalination</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    Installing community-scale <strong>Solar RO Plants</strong>. These units convert sea water to drinking water using the abundant sunlight of Karachi, bypassing the tanker mafia.
                </p>
                <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-400 w-[60%]"></div>
                </div>
                <div className="flex justify-between text-xs text-blue-400 mt-2 font-mono">
                    <span>Units Live</span>
                    <span>60%</span>
                </div>
            </div>

             {/* SOLUTION 6: RAIN HARVESTING */}
             <div className={`hydro-card p-8 rounded-3xl border border-gray-800 group ${activeTab !== 2 ? 'opacity-40 grayscale blur-[1px]' : 'opacity-100'} transition-all duration-500`}>
                <div className="w-12 h-12 bg-blue-900/50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Droplet className="text-blue-400" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Rain Reservoirs</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    Reviving ancient rainwater harvesting techniques. Building underground storage tanks in Ibrahim Hyderi to capture the increasingly heavy monsoon rains.
                </p>
                <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-400 w-[25%]"></div>
                </div>
                <div className="flex justify-between text-xs text-blue-400 mt-2 font-mono">
                    <span>Capacity</span>
                    <span>25%</span>
                </div>
            </div>

        </div>

        {/* 🚀 IMPACT BANNER */}
        <div className="mt-20 bg-gradient-to-r from-emerald-900 to-[#081018] rounded-3xl p-10 border border-emerald-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-10">
                <Wind size={200} text="white" />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-2">Be Part of the Solution</h2>
                    <p className="text-emerald-200">
                        Join 1,200+ volunteers cleaning the coast this Sunday.
                    </p>
                </div>
                <button className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-3 px-8 rounded-lg shadow-lg shadow-emerald-900/50 transition-all transform hover:-translate-y-1">
                    Register as Volunteer
                </button>
            </div>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="text-center py-8 text-gray-600 text-sm border-t border-gray-900 bg-[#05090e]">
        <p>Designing a Sustainable Future for Karachi's Coastline.</p>
      </footer>
    </div>
  );
};

export default Solutions;