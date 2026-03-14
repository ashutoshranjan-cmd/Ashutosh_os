import { useState, useEffect } from 'react';
import { APP_REGISTRY } from '../config/apps';
import { Wifi, Battery, Signal, ChevronUp } from 'lucide-react';

export function MobileDesktop() {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [activeAppId, setActiveAppId] = useState(null);

    // Update time for the status bar
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const handleAppClick = (appId) => {
        setActiveAppId(appId);
    };

    const closeApp = () => {
        setActiveAppId(null);
    };

    // Separate dock apps (the first 4) from home screen apps (the rest)
    const dockApps = APP_REGISTRY.slice(0, 4);
    const homeApps = APP_REGISTRY.slice(4);

    const activeApp = APP_REGISTRY.find(app => app.id === activeAppId);

    return (
        <div className="relative w-full h-[100dvh] overflow-hidden bg-black text-white selection:bg-pink-500/30 font-sans">
            {/* iOS Wallpaper Layer */}
            <div
                className={`absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]
                    ${activeAppId ? 'scale-95 opacity-50 blur-sm' : 'scale-100 opacity-100 blur-0'}
                `}
                style={{
                    background: 'radial-gradient(circle at top left, #3b82f6, #8b5cf6, #ec4899)',
                    backgroundSize: '400% 400%',
                    animation: 'gradientBG 15s ease infinite'
                }}
            />

            {/* Global iOS Status Bar */}
            <div className="absolute top-0 w-full h-12 flex justify-between items-center px-6 z-50 text-white font-medium text-sm pointer-events-none drop-shadow-md">
                <span>
                    {currentTime.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                </span>
                <div className="flex items-center gap-2">
                    <Signal size={16} fill="currentColor" />
                    <Wifi size={16} />
                    <Battery size={20} fill="currentColor" />
                </div>
            </div>

            {/* Default Home Screen View */}
            <div className={`absolute inset-0 pt-16 flex flex-col transition-all duration-500 delay-100 ease-[cubic-bezier(0.32,0.72,0,1)]
                ${activeAppId ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100 scale-100 pointer-events-auto'}
            `}>

                {/* Apps Grid */}
                <div className="flex-1 px-6 pt-4 grid grid-cols-4 gap-x-4 gap-y-6 content-start">
                    {homeApps.map((app) => {
                        const Icon = app.icon;
                        return (
                            <div key={app.id} className="flex flex-col items-center gap-1">
                                <button
                                    onClick={() => handleAppClick(app.id)}
                                    className="w-[16vw] max-w-[64px] aspect-square flex items-center justify-center active:scale-90 transition-transform duration-200"
                                >
                                    <Icon />
                                </button>
                                <span className="text-xs font-medium text-white/90 truncate w-full text-center drop-shadow-sm">
                                    {app.title}
                                </span>
                            </div>
                        );
                    })}
                </div>

                {/* iOS Dock */}
                <div className="px-4 pb-6">
                    <div className="w-full h-[88px] rounded-[32px] bg-white/20 backdrop-blur-xl border border-white/10 flex items-center justify-evenly px-2 shadow-2xl">
                        {dockApps.map((app) => {
                            const Icon = app.icon;
                            return (
                                <button
                                    key={app.id}
                                    onClick={() => handleAppClick(app.id)}
                                    className="w-[16vw] max-w-[60px] aspect-square flex items-center justify-center active:scale-90 transition-transform duration-200 relative group"
                                >
                                    <Icon />
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Full-Screen Open App View */}
            <div
                className={`absolute inset-0 w-full h-full bg-[#1e1e24] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] z-40
                ${activeAppId ? 'translate-y-0' : 'translate-y-[100%]'}`}
            >
                {activeApp && activeApp.component && (
                    <div className="w-full h-full pt-10 pb-[env(safe-area-inset-bottom,20px)] overflow-hidden flex flex-col relative">
                        <activeApp.component />
                    </div>
                )}

                {/* iOS Home Indicator (Swipe Up Bar) */}
                <div
                    className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1/3 h-1.5 bg-white/50 backdrop-blur active:bg-white/80 rounded-full cursor-pointer z-50 transition-colors"
                    onClick={closeApp}
                    title="Swipe up to go home"
                />
            </div>

        </div>
    );
}
