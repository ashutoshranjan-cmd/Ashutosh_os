import React, { createContext, useContext, useState, useEffect } from 'react';

const SettingsContext = createContext(null);

export const DEFAULT_SETTINGS = {
    wallpaper: 'url("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop")',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    fontSize: '16px',
    isDarkMode: true,
    dockSize: '56px',
};

export function SettingsProvider({ children }) {
    const [settings, setSettings] = useState(() => {
        const saved = localStorage.getItem('osSettings');
        if (saved) {
            try {
                return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
            } catch (e) {
                return DEFAULT_SETTINGS;
            }
        }
        return DEFAULT_SETTINGS;
    });

    const updateSetting = (key, value) => {
        setSettings(prev => ({
            ...prev,
            [key]: value
        }));
    };

    // Apply settings to DOM and LocalStorage whenever they change
    useEffect(() => {
        localStorage.setItem('osSettings', JSON.stringify(settings));

        const root = document.documentElement;

        // This directly overrides the variables in index.css
        root.style.setProperty('--os-bg', settings.wallpaper);
        root.style.setProperty('--font-main', settings.fontFamily);

        // Apply font size directly to the root HTML for rem scaling
        root.style.fontSize = settings.fontSize;

        // Apply dynamic dock size
        root.style.setProperty('--dock-size', settings.dockSize);

        // Toggle dark mode class
        if (settings.isDarkMode) {
            root.classList.add('dark-mode', 'dark');
        } else {
            root.classList.remove('dark-mode', 'dark');
        }
    }, [settings]);

    return (
        <SettingsContext.Provider value={{ settings, updateSetting }}>
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
}
