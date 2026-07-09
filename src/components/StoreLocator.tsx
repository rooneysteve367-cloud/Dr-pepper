import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STORES } from '../data';
import { Store } from '../types';
import { Search, MapPin, Navigation, Phone, Clock, Compass, Check, AlertCircle } from 'lucide-react';

export default function StoreLocator() {
  const [zipQuery, setZipQuery] = useState('');
  const [selectedStore, setSelectedStore] = useState<Store>(STORES[0]);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [filteredStores, setFilteredStores] = useState<Store[]>(STORES);
  const [routeRequested, setRouteRequested] = useState<string | null>(null);

  // ZIP Code filter
  const handleZipSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText(null);
    setRouteRequested(null);

    const cleanZip = zipQuery.trim();
    if (!cleanZip) {
      setFilteredStores(STORES);
      return;
    }

    // Filter stores containing or matching zip/city/state
    const found = STORES.filter(
      (s) =>
        s.zip.includes(cleanZip) ||
        s.city.toLowerCase().includes(cleanZip.toLowerCase()) ||
        s.state.toLowerCase().includes(cleanZip.toLowerCase())
    );

    if (found.length === 0) {
      setErrorText('No retail locations found in that area. Showing all available stores.');
      setFilteredStores(STORES);
    } else {
      setFilteredStores(found);
      setSelectedStore(found[0]);
    }
  };

  // GPS Location Trigger
  const handleGPSLookup = () => {
    setGpsLoading(true);
    setErrorText(null);
    setRouteRequested(null);

    setTimeout(() => {
      setGpsLoading(false);
      // Simulate Austin-based coordinate lock
      const targetZip = '78753';
      const found = STORES.filter((s) => s.zip === targetZip);
      setFilteredStores(found);
      if (found.length > 0) {
        setSelectedStore(found[0]);
        setZipQuery(targetZip);
      }
    }, 1200);
  };

  // Mock directions generation
  const requestDirections = (store: Store) => {
    setRouteRequested(`Directions locked from your current coordinate. Proceed 1.4 miles South on I-35, then take Exit 243 directly to ${store.address}.`);
  };

  return (
    <section
      id="locator"
      className="relative bg-[#0A0204] py-24 lg:py-32 overflow-hidden border-t border-white/5"
    >
      {/* Light highlights */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-red-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-20">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-amber-500 mb-3">
            Local Stockists • Instant Refreshment
          </p>
          <h2 className="font-sans font-black text-4xl md:text-5xl xl:text-6xl text-white tracking-tight leading-tight uppercase">
            Find Dr Pepper <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-[#D97706] italic">Near You</span>
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Search & Retailer Listings */}
          <div className="col-span-1 lg:col-span-5 flex flex-col justify-between">
            
            {/* Search Input Box */}
            <div className="p-6 rounded-3xl bg-[#120306] border border-white/5 shadow-xl mb-6">
              <span className="font-mono text-[9px] uppercase tracking-widest text-white/40 block mb-3 font-bold">
                Enter ZIP code or Texas City
              </span>

              <form onSubmit={handleZipSearch} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={zipQuery}
                    onChange={(e) => setZipQuery(e.target.value)}
                    placeholder="e.g. 76701, Austin, Waco"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pl-10 text-white font-mono text-xs placeholder:text-white/30 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                  <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-white/30" />
                </div>

                <button
                  type="submit"
                  className="px-5 py-3 bg-amber-500 text-black font-sans text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-amber-400 transition-colors cursor-pointer"
                >
                  Search
                </button>
              </form>

              {/* GPS button */}
              <button
                type="button"
                onClick={handleGPSLookup}
                className="w-full mt-3 py-2.5 border border-white/10 bg-white/5 rounded-xl font-mono text-[10px] font-bold tracking-widest uppercase text-white/80 hover:bg-white/10 transition-colors flex items-center justify-center space-x-2"
              >
                <Compass className={`w-3.5 h-3.5 text-amber-500 ${gpsLoading ? 'animate-spin' : ''}`} />
                <span>{gpsLoading ? 'Acquiring GPS Signal...' : 'Auto-Detect Location'}</span>
              </button>

              {errorText && (
                <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-start space-x-2">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <p>{errorText}</p>
                </div>
              )}
            </div>

            {/* List entries */}
            <div className="space-y-4 max-h-[440px] overflow-y-auto pr-2 custom-scrollbar flex-1">
              {filteredStores.map((store) => {
                const isSelected = selectedStore.id === store.id;

                return (
                  <div
                    key={store.id}
                    onClick={() => {
                      setSelectedStore(store);
                      setRouteRequested(null);
                    }}
                    className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1C050B] border-amber-500 shadow-lg'
                        : 'bg-[#120306] border-white/5 hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        {store.isPartner && (
                          <span className="inline-block px-1.5 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-500 font-mono text-[7px] uppercase tracking-wider rounded mb-1.5 font-bold">
                            PREMIUM STOCKIST
                          </span>
                        )}
                        <h4 className="font-sans font-black text-sm text-white uppercase tracking-tight">
                          {store.name}
                        </h4>
                        <p className="text-white/60 text-xs font-light mt-1">
                          {store.address}, {store.city}, {store.state} {store.zip}
                        </p>
                      </div>

                      <span className="font-mono text-[10px] text-amber-500 font-bold tracking-wider shrink-0">
                        {store.distance}
                      </span>
                    </div>

                    <div className="flex items-center space-x-4 border-t border-white/5 pt-3 text-[10px] font-mono text-white/40">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-amber-500" />
                        <span>{store.hours}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right Column: Custom Stylized Vector Map Visualizer */}
          <div className="col-span-1 lg:col-span-7 flex flex-col justify-between">
            
            <div className="flex-1 min-h-[380px] rounded-3xl border border-white/10 bg-[#120306] relative overflow-hidden p-6 flex flex-col justify-between">
              
              {/* Custom SVG Stylized Map Layout representing coordinates */}
              <div className="absolute inset-0 opacity-15 pointer-events-none flex items-center justify-center p-8">
                <svg className="w-full h-full fill-none stroke-white" viewBox="0 0 400 300" strokeWidth="1">
                  {/* Decorative topological grid contours representing Texas topography outline */}
                  <path d="M 50 150 Q 120 40 250 80 T 350 250 T 200 280 Z" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
                  <path d="M 60 140 Q 120 50 240 90 T 330 240 T 210 270 Z" stroke="rgba(217,119,6,0.04)" strokeWidth="1" />
                  
                  {/* Map crosshairs */}
                  <line x1="200" y1="0" x2="200" y2="300" stroke="rgba(255,255,255,0.02)" />
                  <line x1="0" y1="150" x2="400" y2="150" stroke="rgba(255,255,255,0.02)" />
                </svg>
              </div>

              {/* Interactive Plotted Dots */}
              <div className="absolute inset-0 pointer-events-auto">
                {filteredStores.map((store) => {
                  // Translate latitude and longitude ranges to a percentage on the map bounding box
                  // TX coordinates bounding box roughly: Lat [29.6 to 31.6], Lng [-97.8 to -95.4]
                  const xPercent = ((store.lng - (-97.8)) / (-95.4 - (-97.8))) * 80 + 10;
                  const yPercent = (1 - (store.lat - 29.6) / (31.6 - 29.6)) * 80 + 10;
                  const isSelected = selectedStore.id === store.id;

                  return (
                    <button
                      key={store.id}
                      onClick={() => {
                        setSelectedStore(store);
                        setRouteRequested(null);
                      }}
                      className="absolute group focus:outline-none cursor-pointer"
                      style={{
                        left: `${xPercent}%`,
                        top: `${yPercent}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      title={store.name}
                      aria-label={`Select ${store.name}`}
                    >
                      {/* Ring pulse */}
                      {isSelected && (
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-amber-500 animate-ping opacity-70" />
                      )}

                      {/* Map marker pin */}
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isSelected
                            ? 'bg-amber-500 scale-125 border border-white'
                            : 'bg-[#611224] border border-white/20 group-hover:bg-amber-400 group-hover:scale-110'
                        }`}
                      >
                        <div className="w-1.5 h-1.5 bg-black rounded-full" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Map header info */}
              <div className="relative z-10 flex items-center justify-between pointer-events-none">
                <span className="font-mono text-[9px] uppercase tracking-widest text-white/40 font-bold">
                  VECTOR COORDINATE VISUALIZER // TX_REGION
                </span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500 font-bold">
                  GPS LOCK: SECURE
                </span>
              </div>

              {/* Selected store overlay card with direct action triggers */}
              <div className="relative z-10 mt-auto bg-[#1C050B]/90 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-2xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-sans font-black text-base text-white uppercase tracking-tight">
                      {selectedStore.name}
                    </h4>
                    <p className="text-white/60 text-xs font-light mt-1">
                      {selectedStore.address}, {selectedStore.city}, {selectedStore.state} {selectedStore.zip}
                    </p>
                    <div className="flex items-center space-x-4 text-[10px] font-mono text-white/40 mt-3">
                      <span className="flex items-center space-x-1">
                        <Phone className="w-3.5 h-3.5 text-amber-500" />
                        <span>{selectedStore.phone}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-amber-500" />
                        <span>{selectedStore.hours}</span>
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => requestDirections(selectedStore)}
                    className="w-full sm:w-auto px-5 py-3 bg-gradient-to-r from-amber-500 to-[#D97706] rounded-xl text-black font-sans text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                  >
                    <Navigation className="w-4 h-4 fill-black" />
                    <span>Get Directions</span>
                  </button>
                </div>

                {/* Simulated Directions Output Panel */}
                <AnimatePresence>
                  {routeRequested && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 p-4 border-t border-white/10 pt-4 text-xs font-mono text-amber-400 leading-relaxed bg-black/40 rounded-xl"
                    >
                      <div className="flex items-start space-x-2">
                        <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        <p>{routeRequested}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
