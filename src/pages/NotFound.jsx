import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass } from 'lucide-react';

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="h-screen bg-[#020617] flex flex-col items-center justify-center text-center p-6 text-white relative overflow-hidden">
      {/* Background Radar Effect */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        <div className="w-[600px] h-[600px] border border-green-500/30 rounded-full animate-ping"></div>
        <div className="absolute w-[400px] h-[400px] border border-green-500/30 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="relative z-10">
        <Compass size={80} className="mx-auto mb-6 text-blue-500 animate-[spin_10s_linear_infinite]" />
        <h1 className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-blue-400 to-transparent">404</h1>
        <h2 className="text-2xl font-bold mb-4 mt-2">Lost at Sea?</h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          The coordinates you are looking for do not exist on our charts. You've drifted into the deep ocean.
        </p>
        <button
          onClick={() => navigate('/fisheries-info')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all"
        >
          Return to Shore
        </button>
      </div>
    </div>
  );
};
export default NotFound;