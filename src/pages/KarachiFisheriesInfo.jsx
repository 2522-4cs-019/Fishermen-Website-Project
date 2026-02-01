import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Anchor,
  AlertTriangle,
  Skull,
  Droplets,
  Wind,
  Ship,
  LogIn,
  Compass,
  Activity,
  XCircle,
  ArrowRight,
} from "lucide-react";

const KarachiFisheriesInfo = () => {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // 🖱️ FLASHLIGHT MOUSE TRACKER
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // 🎨 CUSTOM STYLES & ANIMATIONS
  const styles = `
    @keyframes drift {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-10px) rotate(1deg); }
    }
    @keyframes sludgeFlow {
      0% { background-position: 0% 50%; }
      100% { background-position: 100% 50%; }
    }
    .text-glow { text-shadow: 0 0 20px rgba(59, 130, 246, 0.5); }
    .card-perspective { perspective: 1000px; }
    .card-inner:hover { transform: rotateX(5deg) scale(1.02); }
  `;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050914] overflow-x-hidden relative font-sans text-gray-800 dark:text-gray-200 transition-colors duration-500">
      <style>{styles}</style>

      {/* 🔦 FLASHLIGHT EFFECT (DARK MODE) */}
      <div
        className="fixed inset-0 pointer-events-none z-[1] hidden dark:block transition-opacity duration-300"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(20, 184, 166, 0.08), transparent 80%)`,
        }}
      />

      {/* 🚨 ALERT TICKER */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-red-900/90 text-red-100 text-xs font-bold py-2 overflow-hidden border-b border-red-700">
        <div className="flex justify-center items-center gap-4 animate-pulse">
          <AlertTriangle size={14} />
          <span>
            CRITICAL ALERT: Marine Pollution Levels at Ibrahim Hyderi Exceed
            Safety Limits by 400%
          </span>
          <AlertTriangle size={14} />
        </div>
      </div>

      {/* 🚢 NAVIGATION */}
      <nav className="fixed top-8 left-0 right-0 z-40 flex justify-between items-center px-8 py-4 bg-white/10 dark:bg-black/40 backdrop-blur-xl border-b border-white/10 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="bg-red-600 p-2 rounded-lg text-white">
            <Anchor size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-widest uppercase text-gray-900 dark:text-white">
            Coastal<span className="text-red-500">Watch</span>
          </h1>
        </div>

        <button
          onClick={() => navigate("/login")}
          className="flex items-center gap-2 bg-white/10 hover:bg-red-600 text-gray-800 dark:text-white hover:text-white px-6 py-2 rounded-full font-bold border border-white/20 transition-all active:scale-95"
        >
          <LogIn size={18} />
          <span>Sign In / Report</span>
        </button>
      </nav>

      {/* 🌫️ HERO SECTION: THE FADING COAST */}
      <header className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Dark/Murky Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-300 via-slate-400 to-slate-800 dark:from-slate-900 dark:via-[#0f172a] dark:to-black transition-colors duration-700"></div>

        {/* Fog Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-40 mix-blend-overlay"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 dark:text-red-400 text-sm mb-6 animate-[drift_4s_ease-in-out_infinite]">
            <Activity size={16} />
            <span className="tracking-widest uppercase font-bold">
              Ecological Crisis Report
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 leading-tight drop-shadow-2xl">
            A SEA OF <br />{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-600">
              UNCERTAINTY
            </span>
          </h1>

          <p className="text-xl text-gray-700 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
            Ibrahim Hyderi is the heart of Pakistan's fishing industry, but its
            arteries are clogged. Pollution, poverty, and industrial waste are
            pushing the <strong>Mohana</strong> community to the brink of
            extinction.
          </p>
        </div>

        {/* 🌊 Murky Waves Parallax */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg
            className="w-full h-32 md:h-64 fill-slate-100 dark:fill-[#050914] transition-colors duration-500 opacity-90"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <path
              fillOpacity="1"
              d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128V320H1392C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320H0Z"
            ></path>
          </svg>
        </div>
      </header>

      {/* ☠️ MAIN CONTENT: THE 3 PLAGUES */}
      <main className="relative z-10 pb-20 px-6">
        {/* PROBLEM 1: THE TOXIC RIVERS */}
        <section className="max-w-6xl mx-auto py-20">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-red-500/20 group">
                {/* Image representing pollution/sewage */}
                <img
                  src="https://images.unsplash.com/photo-1621451537084-482c73073a0f?q=80&w=1974&auto=format&fit=crop"
                  alt="Polluted Water"
                  className="w-full h-[400px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-red-900/30 mix-blend-multiply pointer-events-none"></div>
                <div className="absolute bottom-5 left-5 bg-black/60 backdrop-blur px-4 py-2 rounded-lg text-red-400 flex items-center gap-2">
                  <Skull size={20} />
                  <span className="font-bold text-xs uppercase">
                    500 Million Gallons of Untreated Waste
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 space-y-6">
              <h2 className="text-4xl font-black text-gray-900 dark:text-gray-100">
                The Poisoned Veins
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                The <span className="font-bold text-red-600">Lyari</span> and{" "}
                <span className="font-bold text-red-600">Malir</span> rivers
                were once freshwater sources. Today, they are open sewers
                carrying the industrial waste of 20 million people directly into
                the Ibrahim Hyderi harbor.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-red-100 dark:border-red-900/30 shadow-sm">
                  <AlertTriangle className="text-red-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-gray-200">
                      Marine Life Suffocation
                    </h4>
                    <p className="text-sm text-gray-500">
                      Dissolved oxygen levels near the coast are near zero,
                      killing fish breeding grounds.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-red-100 dark:border-red-900/30 shadow-sm">
                  <XCircle className="text-red-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-gray-200">
                      Toxic Catch
                    </h4>
                    <p className="text-sm text-gray-500">
                      Heavy metals (lead, mercury) are entering the food chain,
                      affecting both fishermen and consumers.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* PROBLEM 2: THE EMPTY NETS (Interactive Cards) */}
        <section className="py-20 bg-gray-100 dark:bg-slate-900/50 -mx-6 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-orange-500 font-bold tracking-widest text-sm uppercase">
                Livelihood Crisis
              </span>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mt-2">
                Why The Nets Are Empty
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 card-perspective">
              {/* Card 1 */}
              <div className="card-inner bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border-b-4 border-orange-500 transition-all duration-300">
                <div className="bg-orange-100 dark:bg-orange-900/30 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                  <Ship
                    className="text-orange-600 dark:text-orange-400"
                    size={28}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Deep Sea Trawlers
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  Illegal deep-sea trawlers sweep the ocean floor, catching
                  juvenile fish and destroying the ecosystem before local
                  fishermen can even cast their nets.
                </p>
              </div>

              {/* Card 2 */}
              <div className="card-inner bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border-b-4 border-blue-500 transition-all duration-300">
                <div className="bg-blue-100 dark:bg-blue-900/30 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                  <Droplets
                    className="text-blue-600 dark:text-blue-400"
                    size={28}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  No Clean Water
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  Irony strikes hard: living by the water, the community has no
                  potable water. They spend up to 40% of their daily income
                  buying tanker water.
                </p>
              </div>

              {/* Card 3 */}
              <div className="card-inner bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border-b-4 border-green-500 transition-all duration-300">
                <div className="bg-green-100 dark:bg-green-900/30 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                  <Wind
                    className="text-green-600 dark:text-green-400"
                    size={28}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Mangrove Destruction
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  Land reclamation has destroyed the mangrove forests—the
                  natural nurseries for shrimp and fish—leading to a drastic
                  drop in catch volume.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: CALL TO ACTION & SOLUTIONS */}
        <section className="max-w-4xl mx-auto py-20 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            The Heritage is Sinking.
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">
            The fishermen of Ibrahim Hyderi are not just losing income; they are
            losing an identity that has existed for centuries.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            {/* BUTTON 1: LOGIN/JOIN */}
            <button
              onClick={() => navigate("/login")}
              className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-red-600/50 transition-all transform hover:-translate-y-1"
            >
              Join the Platform
            </button>

            {/* 🆕 BUTTON 2: VIEW SOLUTIONS */}
            <button
              onClick={() => navigate("/solutions")}
              className="w-full md:w-auto bg-white dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-200 dark:border-slate-700 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <span>See The Solutions</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Decorative Card Background (Optional - keep if you have it) */}
          <div className="mt-12 bg-slate-900 dark:bg-blue-900/20 border border-slate-700 p-8 rounded-3xl relative overflow-hidden group text-left">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-2">
                Help Us Monitor The Coast
              </h3>
              <p className="text-blue-200">
                Log catches, report pollution, and track market rates to empower
                the community with data.
              </p>
            </div>
            <Compass
              className="absolute -bottom-10 -right-10 text-white/5 rotate-12"
              size={200}
            />
          </div>
        </section>
      </main>

      {/* 🦶 FOOTER */}
      <footer className="relative bg-[#020617] text-slate-400 py-12 border-t border-white/5 text-sm">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="mb-4">
            "We are the people of the water. If the water dies, we die."
          </p>
          <div className="flex justify-center gap-6 mt-6 opacity-50">
            <span>© 2026 Coastal Watch</span>
            <span>•</span>
            <span>Data Saves Lives</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default KarachiFisheriesInfo;
