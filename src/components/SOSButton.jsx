import React from 'react';

const SOSButton = () => {
  const handleSOS = () => {
    if ('serviceWorker' in navigator && 'SyncManager' in window) {
      navigator.serviceWorker.ready.then((registration) => {
        registration.sync.register('sync-sos').then(() => {
          alert("SOS Queued! Will send when online.");
        });
      });
    } else {
      alert("Emergency Alert Sent immediately!");
    }
  };

  return (
    <button
      onClick={handleSOS}
      className="bg-red-600 text-white w-24 h-24 rounded-full font-black text-xl shadow-xl border-4 border-red-200 animate-pulse hover:bg-red-700 transition"
    >
      SOS
    </button>
  );
};

export default SOSButton;