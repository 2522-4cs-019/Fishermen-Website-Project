import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Wind, Droplets, Sun, CloudRain, Cloud, Thermometer,
  Navigation, Waves, Eye, Sunrise, Sunset, Calendar, Clock
} from 'lucide-react';

const Weather = () => {
  const [current, setCurrent] = useState(null);
  const [hourly, setHourly] = useState([]);
  const [daily, setDaily] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🌊 Fetch Real Weather Data
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Karachi Coordinates
        const lat = 24.8607;
        const lon = 67.0011;

        // Fetch Current + Hourly + Daily
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure,visibility&hourly=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=Asia%2FKarachi`;

        // Fetch Marine Data (Waves)
        const marineUrl = `https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lon}&current=wave_height,wave_direction,wave_period&timezone=Asia%2FKarachi`;

        const [weatherRes, marineRes] = await Promise.all([axios.get(url), axios.get(marineUrl)]);

        const w = weatherRes.data;
        const m = marineRes.data.current;

        // Process Current Data
        setCurrent({
          temp: Math.round(w.current.temperature_2m),
          feelsLike: Math.round(w.current.apparent_temperature),
          humidity: w.current.relative_humidity_2m,
          windSpeed: w.current.wind_speed_10m,
          windDir: w.current.wind_direction_10m,
          pressure: w.current.surface_pressure,
          visibility: w.current.visibility / 1000, // Convert to km
          code: w.current.weather_code,
          waveHeight: m.wave_height,
          wavePeriod: m.wave_period,
          waveDir: m.wave_direction
        });

        // Process Hourly (Next 24 hours)
        const next24 = w.hourly.time.slice(0, 24).map((t, i) => ({
          time: new Date(t).getHours() + ":00",
          temp: Math.round(w.hourly.temperature_2m[i]),
          wind: w.hourly.wind_speed_10m[i],
          code: w.hourly.weather_code[i]
        }));
        setHourly(next24);

        // Process Daily (Next 7 days)
        const next7 = w.daily.time.map((t, i) => ({
          date: new Date(t).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' }),
          max: Math.round(w.daily.temperature_2m_max[i]),
          min: Math.round(w.daily.temperature_2m_min[i]),
          sunrise: w.daily.sunrise[i].split('T')[1],
          sunset: w.daily.sunset[i].split('T')[1],
          code: w.daily.weather_code[i]
        }));
        setDaily(next7);

        setLoading(false);
      } catch (error) {
        console.error("Weather Error:", error);
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  // Helpers
  const getWeatherIcon = (code, size = 24, className = "") => {
    if (code <= 3) return <Sun size={size} className={`text-yellow-400 ${className}`} />;
    if (code <= 48) return <Cloud size={size} className={`text-gray-400 ${className}`} />;
    if (code <= 67) return <CloudRain size={size} className={`text-blue-300 ${className}`} />;
    return <Wind size={size} className={`text-gray-500 ${className}`} />; // Default storm/wind
  };

  const getWindDirection = (deg) => {
    const val = Math.floor((deg / 22.5) + 0.5);
    const arr = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
    return arr[val % 16];
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
      <p className="animate-pulse">Loading Satellite Data...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white pb-24">

      {/* 1. HERO SECTION */}
      <div className="relative p-6 pt-10">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Navigation size={14} className="text-blue-400" />
              <span className="text-sm font-bold uppercase tracking-widest text-blue-200">Karachi Coast</span>
            </div>
            <h1 className="text-6xl font-bold tracking-tighter">{current.temp}°</h1>
            <p className="text-lg text-blue-200 capitalize mt-1">
              {current.code <= 3 ? "Clear Sky" : current.code <= 48 ? "Cloudy" : "Rainy"}
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/10 shadow-xl">
             {getWeatherIcon(current.code, 48)}
          </div>
        </div>

        {/* High / Low / Feels Like */}
        <div className="flex gap-6 mt-6 text-sm font-medium text-blue-200">
          <span className="flex items-center gap-1"><Thermometer size={16}/> Feels {current.feelsLike}°</span>
          <span className="flex items-center gap-1"><Droplets size={16}/> Humidity {current.humidity}%</span>
          <span className="flex items-center gap-1"><Eye size={16}/> Vis {current.visibility}km</span>
        </div>
      </div>

      {/* 2. MARINE VITAL STATS (Grid) */}
      <div className="px-6 mb-8">
        <h2 className="text-xs font-bold text-gray-400 uppercase mb-3 px-1">Marine Conditions</h2>
        <div className="grid grid-cols-2 gap-3">

            {/* WIND CARD */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-2xl relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition">
                    <Wind size={60} />
                </div>
                <div className="flex items-center gap-2 mb-2 text-blue-300">
                    <Wind size={18} />
                    <span className="text-xs font-bold uppercase">Wind</span>
                </div>
                <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold">{current.windSpeed}</span>
                    <span className="text-xs text-gray-400">km/h</span>
                </div>
                <div className="flex items-center gap-1 mt-1 text-sm text-gray-300">
                    <div className="bg-blue-600 rounded-full p-0.5" style={{ transform: `rotate(${current.windDir}deg)` }}>
                        <Navigation size={12} className="text-white" />
                    </div>
                    {getWindDirection(current.windDir)}
                </div>
            </div>

            {/* WAVES CARD */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-2xl relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition">
                    <Waves size={60} />
                </div>
                <div className="flex items-center gap-2 mb-2 text-teal-300">
                    <Waves size={18} />
                    <span className="text-xs font-bold uppercase">Swell</span>
                </div>
                <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold">{current.waveHeight}</span>
                    <span className="text-xs text-gray-400">meters</span>
                </div>
                <div className="flex items-center gap-1 mt-1 text-sm text-gray-300">
                   Period: {current.wavePeriod}s
                </div>
            </div>

        </div>
      </div>

      {/* 3. HOURLY FORECAST (Horizontal Scroll) */}
      <div className="mb-8 pl-6">
        <h2 className="text-xs font-bold text-gray-400 uppercase mb-3">Next 24 Hours</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 pr-6 no-scrollbar">
            {hourly.map((hour, idx) => (
                <div key={idx} className="flex-shrink-0 flex flex-col items-center justify-between bg-white/5 border border-white/10 p-3 rounded-2xl w-[70px] h-[110px]">
                    <span className="text-xs text-gray-400">{hour.time}</span>
                    {getWeatherIcon(hour.code, 24)}
                    <span className="font-bold text-lg">{hour.temp}°</span>
                </div>
            ))}
        </div>
      </div>

      {/* 4. 7-DAY FORECAST (List) */}
      <div className="px-6">
        <h2 className="text-xs font-bold text-gray-400 uppercase mb-3 px-1">7-Day Forecast</h2>
        <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 overflow-hidden">
            {daily.map((day, idx) => (
                <div key={idx} className={`flex items-center justify-between p-4 ${idx !== daily.length - 1 ? 'border-b border-white/5' : ''}`}>
                    <div className="w-16 font-medium text-gray-200">{idx === 0 ? 'Today' : day.date}</div>
                    <div className="flex-1 flex justify-center">
                         {getWeatherIcon(day.code, 20)}
                    </div>
                    <div className="flex gap-4 w-24 justify-end">
                        <span className="font-bold text-white">{day.max}°</span>
                        <span className="text-gray-500 font-medium">{day.min}°</span>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Sun & Tides Info (Static Layout Example) */}
      <div className="px-6 mt-6">
         <div className="bg-gradient-to-r from-orange-900/40 to-purple-900/40 border border-white/10 p-5 rounded-3xl flex justify-between items-center">
             <div className="text-center">
                 <Sunrise size={24} className="mx-auto text-orange-400 mb-1" />
                 <p className="text-xs text-gray-400 uppercase">Sunrise</p>
                 <p className="font-bold">{daily[0]?.sunrise}</p>
             </div>
             <div className="h-8 w-px bg-white/10"></div>
             <div className="text-center">
                 <Sunset size={24} className="mx-auto text-purple-400 mb-1" />
                 <p className="text-xs text-gray-400 uppercase">Sunset</p>
                 <p className="font-bold">{daily[0]?.sunset}</p>
             </div>
         </div>
      </div>

    </div>
  );
};

export default Weather;