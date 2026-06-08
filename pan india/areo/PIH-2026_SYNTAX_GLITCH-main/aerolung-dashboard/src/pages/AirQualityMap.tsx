import { useState, useEffect } from 'react';
import { fetchCitiesAQI, fetchLiveSensors, fetchZones, type CityAQI, type LiveSensor, type RiskZone } from '../services/api';

export default function AirQualityMap() {
    const [cities, setCities] = useState<CityAQI[]>([]);
    const [sensors, setSensors] = useState<LiveSensor[]>([]);
    const [zones, setZones] = useState<RiskZone[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const data = await fetchCitiesAQI();
                setCities(data);
                const sData = await fetchLiveSensors();
                setSensors(sData);
                const zData = await fetchZones();
                setZones(zData);
            } catch (err) {
                console.error("Error loading AQI data:", err);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    // Helper to determine dot color and status text
    const getAQIStatus = (aqi: number) => {
        if (aqi <= 50) return { color: 'emerald', text: 'Good' };
        if (aqi <= 100) return { color: 'yellow', text: 'Moderate' };
        if (aqi <= 200) return { color: 'orange', text: 'Unhealthy' };
        return { color: 'red', text: 'Hazardous' };
    };
    return (
        <div className="relative flex-1 bg-slate-50 dark:bg-[#0b0f1a] overflow-hidden min-h-screen">
            {/* Map Placeholder */}
            <div className="absolute inset-0 z-0">
                <img className="w-full h-full object-cover opacity-60 mix-blend-screen grayscale brightness-75 contrast-125" alt="Dark stylized satellite map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSKpo0LjVwquEBWVs6LoeR-jM4UusHQjpSa5J0Sjb2QrUF6ygQGDlelrg571L53twWBA1YfiUi__wvGYcbCTn9orb40Na2guEPyCneIpwKQEYOjSmQHSYc7BLxQkfIiMXGEKCozVQeyI-6NgFnERbWo2hVNlka-2WJ3KQssBe_DLTTuKUghaQf2Sk_YP6L5ByFCKfGyG4QtxQrK55Cp3xiq2oNyWR-2AZfSxj-5XX8YZs0x_DF10sjoFXnJT-kFZd0O1lkD-hNoBg" />
                {/* Pulsing Hotspots (Map Markers simulated) */}
                {sensors.map((s, i) => (
                    <div key={s.id} className="absolute size-24 bg-red-600/30 rounded-full blur-2xl animate-pulse"
                        style={{ top: `${(i * 25 + 20)}%`, left: `${(i * 30 + 20)}%` }}></div>
                ))}
                {zones.map((z, i) => (
                    <div key={z.id} className="absolute size-40 bg-purple-600/20 rounded-full blur-3xl animate-pulse"
                        style={{ bottom: `${(i * 20 + 20)}%`, right: `${(i * 40 + 20)}%` }}></div>
                ))}
            </div>

            {/* Floating Left Panel: Stations */}
            <div className="absolute top-6 left-6 w-80 glass-panel rounded-xl shadow-2xl z-10 flex flex-col max-h-[calc(100vh-160px)]">
                <div className="p-4 border-b border-slate-300 dark:border-white/10">
                    <div className="relative mb-4">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-700 dark:text-slate-400 text-lg">search</span>
                        <input className="w-full bg-slate-900/50 border border-slate-300 dark:border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-50 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Search station or city..." type="text" />
                    </div>
                    <h3 className="text-slate-900 dark:text-white font-semibold text-sm">Active Monitoring Stations</h3>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
                    {loading ? (
                        <div className="p-4 text-center text-slate-400 text-sm">Fetching live data from backend...</div>
                    ) : (
                        cities.map((cityData, index) => {
                            const status = getAQIStatus(cityData.aqi);
                            return (
                                <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-200 dark:bg-white/5 cursor-pointer border border-transparent hover:border-slate-300 dark:border-white/10 group">
                                    <div className="flex items-center gap-3">
                                        <div className={`size-2 rounded-full bg-${status.color}-500 shadow-[0_0_8px_rgba(var(--color-${status.color}-500),0.8)]`}></div>
                                        <div>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{cityData.city}</p>
                                            <p className="text-xs text-slate-700 dark:text-slate-400">AQI: {cityData.aqi} • {status.text}</p>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined text-slate-600 dark:text-slate-500 group-hover:text-primary">chevron_right</span>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>

            {/* Floating Right Panel: Layers & Legend */}
            <div className="absolute top-6 right-6 w-64 flex flex-col gap-4 z-10">
                {/* Map Layers */}
                <div className="glass-panel rounded-xl p-4 shadow-xl">
                    <h3 className="text-slate-50 dark:text-white text-xs font-bold uppercase tracking-wider mb-4 opacity-70">Map Layers</h3>
                    <div className="grid grid-cols-1 gap-2">
                        <button className="flex items-center justify-between p-2 rounded-lg bg-primary text-slate-50 dark:text-white text-xs font-semibold">
                            <span>PM2.5 (Fine Matter)</span>
                            <span className="material-symbols-outlined text-sm">check_circle</span>
                        </button>
                        <button className="flex items-center justify-between p-2 rounded-lg bg-slate-200 dark:bg-white/5 text-slate-300 hover:bg-white/10 text-xs font-medium">
                            <span>PM10 (Inhalable)</span>
                        </button>
                        <button className="flex items-center justify-between p-2 rounded-lg bg-slate-200 dark:bg-white/5 text-slate-300 hover:bg-white/10 text-xs font-medium">
                            <span>O3 (Ozone)</span>
                        </button>
                        <button className="flex items-center justify-between p-2 rounded-lg bg-slate-200 dark:bg-white/5 text-slate-300 hover:bg-white/10 text-xs font-medium">
                            <span>NO2 (Nitrogen Dioxide)</span>
                        </button>
                        <button className="flex items-center justify-between p-2 rounded-lg bg-slate-200 dark:bg-white/5 text-slate-300 hover:bg-white/10 text-xs font-medium">
                            <span>SO2 (Sulfur Dioxide)</span>
                        </button>
                    </div>
                </div>

                {/* Legend */}
                <div className="glass-panel rounded-xl p-4 shadow-xl">
                    <h3 className="text-slate-50 dark:text-white text-xs font-bold uppercase tracking-wider mb-3 opacity-70">AQI Index</h3>
                    <div className="h-2 w-full aqi-gradient rounded-full mb-3"></div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-700 dark:text-slate-400">
                            <span>Good</span>
                            <span className="text-emerald-400">0 - 50</span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-700 dark:text-slate-400">
                            <span>Moderate</span>
                            <span className="text-yellow-400">51 - 100</span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-700 dark:text-slate-400">
                            <span>Unhealthy</span>
                            <span className="text-orange-500">101 - 200</span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-700 dark:text-slate-400">
                            <span>Hazardous</span>
                            <span className="text-red-500">201+</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Zoom Controls */}
            <div className="absolute bottom-32 right-6 flex flex-col gap-2 z-10">
                <button className="size-10 glass-panel rounded-lg flex items-center justify-center text-slate-50 dark:text-white hover:bg-primary">
                    <span className="material-symbols-outlined">add</span>
                </button>
                <button className="size-10 glass-panel rounded-lg flex items-center justify-center text-slate-50 dark:text-white hover:bg-primary">
                    <span className="material-symbols-outlined">remove</span>
                </button>
                <button className="size-10 glass-panel rounded-lg flex items-center justify-center text-slate-50 dark:text-white hover:bg-primary mt-2">
                    <span className="material-symbols-outlined">near_me</span>
                </button>
            </div>

            {/* Bottom Panel: Timeline/Forecast Slider */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-400px)] glass-panel rounded-2xl p-6 shadow-2xl z-10 border-t border-white/20">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                        <button className="size-8 bg-primary rounded-full flex items-center justify-center text-slate-50 dark:text-white">
                            <span className="material-symbols-outlined text-sm">play_arrow</span>
                        </button>
                        <div>
                            <h4 className="text-slate-50 dark:text-white text-sm font-semibold leading-none">24-Hour Forecast</h4>
                            <p className="text-xs text-slate-700 dark:text-slate-400 mt-1">Showing PM2.5 projections for Next 24 Hours</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <span className="px-2 py-1 rounded bg-slate-200 dark:bg-white/5 text-[10px] font-bold text-slate-300">NOW: 14:00</span>
                        <span className="px-2 py-1 rounded bg-primary/20 text-[10px] font-bold text-primary">PROJECTED: 22:00</span>
                    </div>
                </div>

                <div className="relative pt-2">
                    {/* Timeline track */}
                    <div className="h-1 w-full bg-white/10 rounded-full relative">
                        {/* Selected Progress */}
                        <div className="absolute left-0 top-0 h-1 w-[60%] bg-primary rounded-full"></div>
                        {/* Markers */}
                        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full flex justify-between px-1">
                            <div className="size-2 rounded-full bg-slate-500"></div>
                            <div className="size-2 rounded-full bg-slate-500"></div>
                            <div className="size-2 rounded-full bg-slate-500"></div>
                            <div className="size-2 rounded-full bg-slate-500"></div>
                            <div className="size-2 rounded-full bg-slate-500"></div>
                            <div className="size-2 rounded-full bg-slate-500"></div>
                        </div>
                        {/* Handle */}
                        <div className="absolute left-[60%] top-1/2 -translate-y-1/2 size-4 bg-primary border-2 border-white rounded-full shadow-[0_0_15px_rgba(60,131,246,0.6)] cursor-grab active:cursor-grabbing"></div>
                    </div>

                    {/* Time Labels */}
                    <div className="flex justify-between mt-4 text-[10px] font-medium text-slate-600 dark:text-slate-500 uppercase tracking-tighter">
                        <span>08:00</span>
                        <span>12:00</span>
                        <span className="text-primary font-bold">16:00</span>
                        <span>20:00</span>
                        <span>00:00</span>
                        <span>04:00</span>
                        <span>08:00</span>
                    </div>
                </div>
            </div>

            {/* Station Tooltip Overlay (Example) */}
            <div className="absolute top-[45%] left-[52%] glass-panel p-4 rounded-xl shadow-2xl z-20 w-48 border border-primary/40">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">EXCELLENT</span>
                    <span className="material-symbols-outlined text-slate-700 dark:text-slate-400 text-sm">close</span>
                </div>
                <p className="text-xs font-bold text-slate-50 dark:text-white mb-1">Oakland Tech Hub</p>
                <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-slate-50 dark:text-white">12</span>
                    <span className="text-[10px] text-slate-700 dark:text-slate-400 uppercase">AQI</span>
                </div>
                <button className="w-full mt-3 py-1.5 bg-primary/20 hover:bg-primary/30 text-primary text-[10px] font-bold rounded-lg transition-colors">
                    STATION DETAILS
                </button>
                {/* Pointer */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 size-4 glass-panel rotate-45 border-t-0 border-l-0"></div>
            </div>
        </div>
    );
}
