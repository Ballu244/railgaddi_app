import React, { useState, useEffect } from 'react';
import { Navigation, Train, Search } from 'lucide-react';
import LiveMap from '../components/map/LiveMap';
import { trainApi } from '../services/api';

export default function LiveMapPage() {
  const [availableTrains, setAvailableTrains] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState('');
  const [liveData, setLiveData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAvailableTrains();
  }, []);

  useEffect(() => {
    if (selectedTrain) {
      fetchTrainMapData(selectedTrain);
    }
  }, [selectedTrain]);

  const fetchAvailableTrains = async () => {
    try {
      const res = await trainApi.search('');
      if (res.success && res.data && res.data.length > 0) {
        setAvailableTrains(res.data);
        setSelectedTrain(res.data[0].trainNumber);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchTrainMapData = async (trainNum) => {
    setLoading(true);
    try {
      const res = await trainApi.getLiveStatus(trainNum);
      if (res.success && res.data) {
        setLiveData(res.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Navigation className="w-7 h-7 text-amber-500" />
            <span>Live Interactive Railway Map</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-0.5">
            Real-time geospatial tracking of trains and stations across India
          </p>
        </div>

        {/* Dynamic Select Train Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {availableTrains.map((t) => (
            <button
              key={t.trainNumber}
              onClick={() => setSelectedTrain(t.trainNumber)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedTrain === t.trainNumber
                  ? 'bg-railway-500 text-white shadow-md'
                  : 'bg-white dark:bg-[#0B1F33] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {t.trainNumber} {t.trainName}
            </button>
          ))}
        </div>
      </div>

      {/* Map Container */}
      <div className="relative">
        <LiveMap
          trainNumber={liveData?.trainNumber || selectedTrain}
          trainName={liveData?.trainName || 'Express Train'}
          currentCoordinates={liveData?.currentCoordinates}
          route={liveData?.route || []}
          speedKm={liveData?.speedKm || 85}
          delayMinutes={liveData?.delayMinutes || 0}
          height="600px"
        />
      </div>

    </div>
  );
}
