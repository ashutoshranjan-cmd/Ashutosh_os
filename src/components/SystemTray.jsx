import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
    Battery, Camera, Settings, Lock, Power,
    VolumeX, Volume2, Sun, Wifi, Bluetooth, Zap,
    Moon, Contrast, Plane, ChevronRight
} from 'lucide-react';
import { useSettings } from '../hooks/useSettings';

export function SystemTray({ onClose, onOpenSettings, onLock, onReboot }) {
    const { settings, updateSetting } = useSettings();
    const isDarkMode = settings.isDarkMode;
    const setIsDarkMode = (val) => updateSetting('isDarkMode', val);

    const [volume, setVolume] = useState(40);
    const [brightness, setBrightness] = useState(80);
    const [wifiEnabled, setWifiEnabled] = useState(true);
    const [bluetoothEnabled, setBluetoothEnabled] = useState(false);
    const [nightLight, setNightLight] = useState(false);
    const [airplaneMode, setAirplaneMode] = useState(false);
    const [showRebootConfirm, setShowRebootConfirm] = useState(false);

    // Stop propagation so clicking inside doesn't close it
    const handleTrayClick = (e) => {
        e.stopPropagation();
    };

    return (
        <div
            className="win11-tray glass-panel"
            onClick={handleTrayClick}
        >
            <div className="tray-header">
                <div className="battery-pill">
                    <Battery size={16} />
                    <span>100%</span>
                </div>
                <div className="header-actions">
                    <button className="action-btn" title="Screen Snipping"><Camera size={14} /></button>
                    <button
                        className="action-btn"
                        title="Settings"
                        onClick={onOpenSettings}
                    >
                        <Settings size={14} />
                    </button>
                    <button
                        className="action-btn"
                        title="Lock Screen"
                        onClick={onLock}
                    >
                        <Lock size={14} />
                    </button>
                    <button
                        className="action-btn"
                        title="Restart"
                        onClick={() => setShowRebootConfirm(true)}
                        style={{ color: showRebootConfirm ? '#ef4444' : undefined }}
                    >
                        <Power size={14} />
                    </button>
                </div>
            </div>

            <div className="tray-sliders">
                <div className="slider-row">
                    {volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                    <input
                        type="range"
                        min="0" max="100"
                        value={volume}
                        onChange={(e) => setVolume(parseInt(e.target.value))}
                        className="win11-slider"
                        style={{ '--value': `${volume}%` }}
                    />
                </div>
                <div className="slider-row">
                    <Sun size={18} />
                    <input
                        type="range"
                        min="0" max="100"
                        value={brightness}
                        onChange={(e) => setBrightness(parseInt(e.target.value))}
                        className="win11-slider"
                        style={{ '--value': `${brightness}%` }}
                    />
                </div>
            </div>

            <div className="tray-grid">
                {/* Wi-Fi */}
                <div className={`grid-btn-container ${wifiEnabled ? 'active' : ''}`}>
                    <button className="grid-btn-main" onClick={() => setWifiEnabled(!wifiEnabled)}>
                        <Wifi size={18} />
                        <div className="grid-btn-text">
                            <span className="title">Wi-Fi</span>
                            <span className="subtitle">{wifiEnabled ? 'Excitel_route...' : 'Off'}</span>
                        </div>
                    </button>
                    <button className="grid-btn-chevron">
                        <ChevronRight size={16} />
                    </button>
                </div>

                {/* Bluetooth */}
                <div className={`grid-btn-container ${bluetoothEnabled ? 'active' : ''}`}>
                    <button className="grid-btn-main" onClick={() => setBluetoothEnabled(!bluetoothEnabled)}>
                        <Bluetooth size={18} />
                        <div className="grid-btn-text">
                            <span className="title">Bluetooth</span>
                            <span className="subtitle">{bluetoothEnabled ? 'On' : 'Off'}</span>
                        </div>
                    </button>
                    <button className="grid-btn-chevron">
                        <ChevronRight size={16} />
                    </button>
                </div>

                {/* Power Mode */}
                <div className={`grid-btn-single`}>
                    <button className="grid-btn-main">
                        <Zap size={18} />
                        <div className="grid-btn-text">
                            <span className="title">Power Mode</span>
                            <span className="subtitle">Balanced</span>
                        </div>
                    </button>
                </div>

                {/* Night Light */}
                <div className={`grid-btn-single ${nightLight ? 'active' : ''}`}>
                    <button className="grid-btn-main" onClick={() => setNightLight(!nightLight)}>
                        <Moon size={18} />
                        <div className="grid-btn-text">
                            <span className="title">Night Light</span>
                        </div>
                    </button>
                </div>

                {/* Dark Style */}
                <div className={`grid-btn-single ${isDarkMode ? 'active' : ''}`}>
                    <button className="grid-btn-main" onClick={() => setIsDarkMode(!isDarkMode)}>
                        <Contrast size={18} />
                        <div className="grid-btn-text">
                            <span className="title">Dark Style</span>
                        </div>
                    </button>
                </div>

                {/* Airplane Mode */}
                <div className={`grid-btn-single ${airplaneMode ? 'active' : ''}`}>
                    <button className="grid-btn-main" onClick={() => setAirplaneMode(!airplaneMode)}>
                        <Plane size={18} />
                        <div className="grid-btn-text">
                            <span className="title">Airplane Mode</span>
                        </div>
                    </button>
                </div>
            </div>
            {/* Reboot confirm */}
            {showRebootConfirm && createPortal(
                <div className="fixed inset-0 z-[100000] flex items-center justify-center">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
                        onClick={() => setShowRebootConfirm(false)}
                    />

                    {/* Modal Content - Separated from centering container to avoid transform conflicts */}
                    <div
                        style={{
                            background: 'rgba(30,30,40,0.95)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: 18,
                            padding: '24px',
                            width: 320,
                            zIndex: 100001,
                            boxShadow: '0 30px 90px rgba(0,0,0,0.8)',
                            animation: 'macWindowOpen 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
                            color: 'white',
                            position: 'relative'
                        }}
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="flex flex-col items-center text-center">
                            <div className="w-14 h-14 rounded-full bg-red-500/15 flex items-center justify-center mb-4">
                                <Power size={28} className="text-red-500" />
                            </div>
                            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Restart computer?</h2>
                            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginBottom: 28, lineHeight: 1.5 }}>
                                Are you sure you want to restart AshutoshOS? Any unsaved changes will be lost.
                            </p>
                            <div className="flex gap-3 w-full">
                                <button
                                    onClick={() => setShowRebootConfirm(false)}
                                    style={{
                                        flex: 1,
                                        padding: '12px 0',
                                        borderRadius: 12,
                                        background: 'rgba(255,255,255,0.08)',
                                        color: 'white',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontWeight: 600,
                                        fontSize: 14
                                    }}
                                >Cancel</button>
                                <button
                                    onClick={() => { setShowRebootConfirm(false); onReboot?.(); }}
                                    style={{
                                        flex: 1,
                                        padding: '12px 0',
                                        borderRadius: 12,
                                        background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                                        color: 'white',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontWeight: 700,
                                        fontSize: 14,
                                        boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
                                    }}
                                >Restart</button>
                            </div>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
}
