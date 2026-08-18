import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Train, MapPin, Gauge, Clock, ShieldAlert } from 'lucide-react';

// Custom SVG Icons for Train and Station Markers
const createTrainIcon = () => {
  return L.divIcon({
    className: 'custom-train-marker',
    html: `
      <div className="train-pulse-marker w-10 h-10 rounded-full bg-gradient-to-tr from-railway-500 to-amber-500 text-white flex items-center justify-center shadow-2xl border-2 border-white ring-4 ring-railway-500/30 cursor-pointer">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
          <line x1="4" x2="4" y1="22" y2="15"></line>
        </svg>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
};

const createStationIcon = (isHighlight = false) => {
  return L.divIcon({
    className: 'custom-station-marker',
    html: `
      <div className="w-5 h-5 rounded-full ${isHighlight ? 'bg-amber-500 ring-4 ring-amber-500/30' : 'bg-slate-700 dark:bg-slate-300'} border-2 border-white shadow-md flex items-center justify-center cursor-pointer">
        <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
      </div>
    `,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
};

// Component to dynamically re-center map when coordinates change
function RecenterMap({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center && center.lat && center.lng) {
      map.setView([center.lat, center.lng], map.getZoom());
    }
  }, [center, map]);
  return null;
}

export default function LiveMap({ trainNumber, trainName, currentCoordinates, route = [], speedKm = 85, delayMinutes = 18, height = "450px" }) {
  // Default to Kanpur / Central India center if not provided
  const centerPos = currentCoordinates && currentCoordinates.lat ? [currentCoordinates.lat, currentCoordinates.lng] : [26.4499, 80.3319];

  // Extract station coordinates array for Polyline
  const polylineCoords = route
    .filter((st) => st.lat && st.lng)
    .map((st) => [st.lat, st.lng]);

  return (
    <div style={{ height }} className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
      <MapContainer
        center={centerPos}
        zoom={7}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
      >
        {/* OpenStreetMap Dark / Light Tiles */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <RecenterMap center={currentCoordinates} />

        {/* Route Line Polyline */}
        {polylineCoords.length > 1 && (
          <Polyline
            positions={polylineCoords}
            pathOptions={{ color: '#1769AA', weight: 5, opacity: 0.85, dashArray: '8, 8' }}
          />
        )}

        {/* Station Markers */}
        {route.map((st, index) => {
          if (!st.lat || !st.lng) return null;
          return (
            <Marker
              key={index}
              position={[st.lat, st.lng]}
              icon={createStationIcon(st.status === 'current')}
            >
              <Popup>
                <div className="p-1 font-sans">
                  <div className="font-bold text-base text-amber-400">{st.stationName}</div>
                  <div className="text-xs text-slate-300 font-mono">Code: {st.stationCode}</div>
                  <div className="text-xs text-slate-300 mt-1">
                    Scheduled: {st.arrivalTime} / {st.departureTime}
                  </div>
                  {st.platform && <div className="text-xs text-slate-400">Platform #{st.platform}</div>}
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Train Location Live Marker */}
        {currentCoordinates && currentCoordinates.lat && (
          <Marker position={[currentCoordinates.lat, currentCoordinates.lng]} icon={createTrainIcon()}>
            <Popup>
              <div className="p-2 font-sans space-y-2 max-w-[220px]">
                <div className="border-b border-slate-700 pb-1">
                  <span className="font-extrabold text-amber-400 text-sm block">
                    Train {trainNumber || '12302'}
                  </span>
                  <span className="text-xs text-white font-semibold">{trainName || 'Rajdhani Express'}</span>
                </div>

                <div className="text-xs text-slate-200 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <Gauge className="w-3.5 h-3.5 text-railway-400" />
                    <span>Speed: <strong className="text-white">{speedKm} km/h</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Delay: <strong className="text-rose-400">+{delayMinutes} min</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px]">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>Approximate GPS Location</span>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>

      {/* Floating Map Legend Overlay */}
      <div className="absolute bottom-4 left-4 z-20 bg-[#0B1F33]/90 backdrop-blur-md px-3.5 py-2.5 rounded-xl text-white text-xs border border-slate-700 shadow-xl hidden sm:flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-amber-500"></div>
          <span>Train Location</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-slate-300"></div>
          <span>Railway Station</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-1 bg-railway-500"></div>
          <span>Track Line</span>
        </div>
      </div>
    </div>
  );
}
