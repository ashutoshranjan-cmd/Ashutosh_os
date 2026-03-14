import { useWindowManager } from '../hooks/useWindowManager';
import { useState, useEffect } from 'react';
import { Wifi, Volume2, Battery } from 'lucide-react';
import { SystemTray } from './SystemTray';

export function Taskbar({ apps, onLock, onReboot }) {
    const { windows, activeWindow, openApp, minimizeApp, focusApp } = useWindowManager();
    const [time, setTime] = useState(new Date());
    const [showTray, setShowTray] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };
    const formatDate = (date) => {
        return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
    };

    const handleAppClick = (appConfig) => {
        const existingWindow = windows.find(w => w.id === appConfig.id);
        if (existingWindow) {
            if (existingWindow.id === activeWindow && !existingWindow.isMinimized) {
                minimizeApp(existingWindow.id);
            } else {
                focusApp(existingWindow.id);
            }
        } else {
            openApp(appConfig.id, appConfig);
        }
    };

    const isAnyMaximized = windows.some(w => !w.isMinimized && w.isMaximized);

    return (
        <>
            <div className="absolute top-0 left-0 right-0 h-7 px-4 flex items-center justify-between z-max select-none glass-panel"
                style={{
                    backgroundColor: 'var(--window-header)',
                    borderBottom: '1px solid var(--window-border)',
                    color: 'var(--text-dark)'
                }}>

                {/* Top Menu Bar (Left) */}
                <div className="flex items-center gap-4 text-sm font-medium">
                    <span className="font-bold flex items-center gap-1 cursor-default text-lg dark:invert grayscale contrast-200 brightness-0 dark:brightness-200 -rotate-12" style={{ lineHeight: 1 }}>
                        🍍
                    </span>
                    <span className="cursor-default hover-opacity-70 transition-opacity">File</span>
                    <span className="cursor-default hover-opacity-70 transition-opacity">Edit</span>
                    <span className="cursor-default hover-opacity-70 transition-opacity">View</span>
                    <span className="cursor-default hover-opacity-70 transition-opacity">Help</span>
                </div>

                {/* Top Menu Bar (Right) */}
                <div className="flex items-center gap-4 text-sm font-medium">
                    <button
                        onClick={() => setShowTray(!showTray)}
                        className="hover-opacity-70 transition-opacity flex items-center gap-2 cursor-pointer px-3 py-1 rounded-md"
                        style={{
                            color: 'var(--text-dark)',
                            backgroundColor: showTray ? 'rgba(0,0,0,0.1)' : 'transparent',
                            border: 'none',
                            outline: 'none'
                        }}
                        title="Quick Settings"
                    >
                        <Wifi size={14} />
                        <Volume2 size={14} />
                        <Battery size={14} />
                    </button>
                    <span>{formatDate(time)}</span>
                    <span>{formatTime(time)}</span>
                </div>
            </div>

            {showTray && (
                <>
                    <div
                        className="fixed inset-0"
                        style={{ zIndex: 99999 }}
                        onClick={() => setShowTray(false)}
                    />
                    <SystemTray
                        onClose={() => setShowTray(false)}
                        onOpenSettings={() => { setShowTray(false); openApp('settings', apps.find(a => a.id === 'settings')); }}
                        onLock={() => { setShowTray(false); onLock?.(); }}
                        onReboot={() => { setShowTray(false); onReboot?.(); }}
                    />
                </>
            )}

            {/* Dock (Bottom) */}
            <div className={`dock-wrapper ${isAnyMaximized ? 'dock-auto-hide' : ''}`}>
                <div className="dock-container px-3 py-2 rounded-2xl flex items-center gap-3 glass-panel"
                    style={{
                        backgroundColor: 'var(--dock-bg)',
                        border: '1px solid var(--dock-border)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                    }}>

                    {apps.map((app) => {
                        const isOpen = windows.some(w => w.id === app.id);
                        const isActive = activeWindow === app.id;

                        return (
                            <div
                                key={app.id}
                                className="relative group cursor-pointer"
                                onClick={() => handleAppClick(app)}
                            >
                                {/* Tooltip */}
                                <div className="absolute -top-12 left-1-2 -translate-x-1-2 px-3 py-1 bg-black-80 text-white text-xs rounded-md opacity-0 group-hover-opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                                    {app.title}
                                </div>

                                {/* Icon Container with hover animation */}
                                <div className={`flex items-center justify-center transition-all duration-300 transform group-hover:-translate-y-2 group-hover:scale-110`}
                                    style={{ width: 'var(--dock-size)', height: 'var(--dock-size)' }}>
                                    <app.icon />
                                </div>

                                {/* Active Indicator */}
                                {isOpen && (
                                    <div className="absolute -bottom-2 left-1-2 -translate-x-1-2 w-1-5 h-1-5 rounded-full bg-white-80" />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </>
    );
}
