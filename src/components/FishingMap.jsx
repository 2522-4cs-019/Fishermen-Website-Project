import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Circle, Popup, Tooltip, Marker, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Map as MapIcon, Navigation } from 'lucide-react';

// ⚓ Fix for default Leaflet marker icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// 🚤 Custom Boat Icon
const boatIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20]
});

// 📍 ZONES DATA
const zones = [
  { id: 101, name: "PNS Himalaya (Naval Base)", type: "restricted", coords: [24.79, 66.97], radius: 3000, details: "Strictly Prohibited. Navy Patrol active.", color: "red" },
  { id: 102, name: "Port Qasim Channel", type: "restricted", coords: [24.75, 67.15], radius: 4000, details: "Commercial Shipping Lane. Danger of collision.", color: "red" },
  { id: 1, name: "Deep Sea - Zone A", type: "fishing", species: ["Surmai", "Tuna", "Grouper"], coords: [24.60, 66.85], radius: 8000, details: "Best for large game fish.", color: "blue" },
  { id: 2, name: "Coastal Shelf - Zone B", type: "fishing", species: ["Heera", "Dambra", "Pomfret"], coords: [24.70, 66.90], radius: 6000, details: "Rocky bottom. Good for line fishing.", color: "green" },
  { id: 3, name: "Korangi Creek", type: "fishing", species: ["Prawns", "Crab", "Ladyfish"], coords: [24.76, 67.10], radius: 4500, details: "Muddy bottom. Shellfish area.", color: "orange" }
];

// 🧭 Recenter Button Component
const RecenterButton = ({ location }) => {
    const map = useMap();
    return (
        <button
            onClick={() => location ? map.flyTo(location, 12) : alert("Waiting for GPS signal...")}
            className="absolute bottom-4 right-4 z-[1000] bg-white p-3 rounded-full shadow-xl border-2 border-blue-600 text-blue-600 active:scale-95"
        >
            <Navigation size={24} className="fill-current" />
        </button>
    );
};

const FishingMap = () => {
  const [filter, setFilter] = useState('all');
  const [myLocation, setMyLocation] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
        const watcher = navigator.geolocation.watchPosition(
            (pos) => setMyLocation([pos.coords.latitude, pos.coords.longitude]),
            (err) => console.error(err),
            { enableHighAccuracy: true }
        );
        return () => navigator.geolocation.clearWatch(watcher);
    }
  }, []);

  const visibleZones = zones.filter(z => filter === 'all' || z.type === filter);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden relative">

      {/* Header Controls */}
      <div className="p-4 bg-white border-b border-gray-100 flex justify-between items-center z-10 relative">
        <div className="flex items-center gap-2">
            <MapIcon className="text-blue-600" />
            <h3 className="font-bold text-gray-800">Live Navigation</h3>
        </div>
        <div className="flex gap-1 text-[10px] font-bold">
            <button onClick={() => setFilter('all')} className={`px-2 py-1 rounded border ${filter === 'all' ? 'bg-gray-800 text-white' : 'bg-gray-100'}`}>All</button>
            <button onClick={() => setFilter('fishing')} className={`px-2 py-1 rounded border ${filter === 'fishing' ? 'bg-green-600 text-white' : 'bg-green-50 text-green-700'}`}>Fish</button>
            <button onClick={() => setFilter('restricted')} className={`px-2 py-1 rounded border ${filter === 'restricted' ? 'bg-red-600 text-white' : 'bg-red-50 text-red-700'}`}>No-Go</button>
        </div>
      </div>

      {/* 🗺️ MAP CONTAINER - INCREASED HEIGHT HERE */}
      {/* Changed h-96 to h-[600px] (approx 60% of a mobile screen) */}
      <div className="h-[600px] w-full relative z-0">
        <MapContainer
            center={[24.75, 67.00]}
            zoom={10}
            style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />

          {myLocation && (
             <Marker position={myLocation} icon={boatIcon}>
                <Popup>🚤 My Boat</Popup>
             </Marker>
          )}

          {visibleZones.map((zone) => (
            <Circle
              key={zone.id}
              center={zone.coords}
              pathOptions={{ color: zone.color, fillColor: zone.color, fillOpacity: 0.2 }}
              radius={zone.radius}
            >
              <Popup>
                <div className="p-1">
                    <h3 className="font-bold">{zone.name}</h3>
                    <p className="text-xs mt-1">{zone.details}</p>
                </div>
              </Popup>
              <Tooltip direction="center" permanent>
                 <span className={`font-bold text-[10px] ${zone.type === 'restricted' ? 'text-red-800' : 'text-blue-800'}`}>
                    {zone.name}
                 </span>
              </Tooltip>
            </Circle>
          ))}

          <RecenterButton location={myLocation} />
        </MapContainer>
      </div>

      {/* Footer Info */}
      <div className={`text-white text-xs p-2 text-center font-bold ${myLocation ? 'bg-blue-600' : 'bg-orange-500 animate-pulse'}`}>
         {myLocation ? `📡 GPS Active: ${myLocation[0].toFixed(4)}, ${myLocation[1].toFixed(4)}` : '🛰️ Searching for Satellites...'}
      </div>
    </div>
  );
};

export default FishingMap;