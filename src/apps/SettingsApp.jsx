import React from 'react';
import { useSettings, DEFAULT_SETTINGS } from '../hooks/useSettings';
import { Image, Type, Scaling, Sun, Moon, LayoutGrid } from 'lucide-react';

const WALLPAPERS = [
    { id: 'default', name: 'Monterey Graphic', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop' },
    { id: 'desert', name: 'Mojave Desert', url: 'https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=2560&auto=format&fit=crop' },
    { id: 'ocean', name: 'Deep Ocean', url: 'https://images.unsplash.com/photo-1551405780-03882d5a2ba7?q=80&w=2560&auto=format&fit=crop' },
    { id: 'space', name: 'Deep Space', url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2560&auto=format&fit=crop' },
    { id: 'abstract', name: 'Abstract Liquid', url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2560&auto=format&fit=crop' },
    { id: 'gradient', name: 'Pink Gradient', url: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2560&auto=format&fit=crop' }
];

const FONTS = [
    { id: 'system', name: 'System Default', value: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' },
    { id: 'sans', name: 'Inter (Modern)', value: '"Inter", sans-serif' },
    { id: 'mono', name: 'Fira Code (Monospace)', value: '"Fira Code", monospace' },
    { id: 'serif', name: 'Playfair Display (Serif)', value: '"Playfair Display", serif' }
];

const FONT_SIZES = [
    { id: 'small', name: 'Small', value: '14px' },
    { id: 'medium', name: 'Medium (Default)', value: '16px' },
    { id: 'large', name: 'Large', value: '18px' },
    { id: 'xlarge', name: 'Extra Large', value: '20px' }
];

const DOCK_SIZES = [
    { id: 'small', name: 'Small (48px)', value: '48px' },
    { id: 'medium', name: 'Medium (56px)', value: '56px' },
    { id: 'large', name: 'Large (64px)', value: '64px' },
    { id: 'xlarge', name: 'Extra Large (72px)', value: '72px' }
];

export function SettingsApp() {
    const { settings, updateSetting } = useSettings();
    const isDark = settings.isDarkMode;

    const handleWallpaperChange = (url) => {
        updateSetting('wallpaper', `url('${url}')`);
    };

    const handleReset = () => {
        updateSetting('wallpaper', DEFAULT_SETTINGS.wallpaper);
        updateSetting('fontFamily', DEFAULT_SETTINGS.fontFamily);
        updateSetting('fontSize', DEFAULT_SETTINGS.fontSize);
        updateSetting('isDarkMode', DEFAULT_SETTINGS.isDarkMode);
        updateSetting('dockSize', DEFAULT_SETTINGS.dockSize);
    };

    return (
        <div className={`flex flex-col h-full w-full ${isDark ? 'bg-[#1a1b1e] text-gray-200' : 'bg-[#f8f9fa] text-gray-800'} overflow-y-auto`}>
            <div className="flex-1 p-6 md:p-10 max-w-4xl mx-auto w-full">

                <div className={`flex items-center justify-between mb-8 pb-4 border-b ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                    <div>
                        <h1 className="text-3xl font-bold">Settings</h1>
                        <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Customize your operating system experience.</p>
                    </div>
                    <button
                        onClick={handleReset}
                        className={`px-4 py-2 text-sm rounded-lg transition-colors font-medium ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-200 hover:bg-gray-300'}`}
                    >
                        Reset to Defaults
                    </button>
                </div>

                {/* Wallpaper Section */}
                <section className="mb-12">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Image className="text-blue-500" size={24} />
                        Desktop Wallpaper
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {WALLPAPERS.map((wp) => {
                            const isSelected = settings.wallpaper.includes(wp.url);
                            return (
                                <button
                                    key={wp.id}
                                    onClick={() => handleWallpaperChange(wp.url)}
                                    className={`relative group rounded-xl overflow-hidden aspect-video border-2 transition-all shadow-sm hover:shadow-md
                                        ${isSelected ? 'border-blue-500 scale-[1.02]' : `border-transparent ${isDark ? 'hover:border-gray-600' : 'hover:border-gray-300'}`}
                                    `}
                                >
                                    <img src={wp.url} alt={wp.name} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <span className="text-white font-medium text-sm drop-shadow-md">{wp.name}</span>
                                    </div>
                                    {isSelected && (
                                        <div className="absolute top-2 right-2 w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-sm" />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {/* Font Style Section */}
                    <section>
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <Type className="text-pink-500" size={24} />
                            Typography Family
                        </h2>
                        <div className="flex flex-col gap-2">
                            {FONTS.map((font) => (
                                <button
                                    key={font.id}
                                    onClick={() => updateSetting('fontFamily', font.value)}
                                    className={`px-4 py-3 text-left rounded-lg transition-colors border
                                        ${settings.fontFamily === font.value
                                            ? (isDark ? 'bg-pink-500/10 border-pink-500/30 text-pink-300' : 'bg-pink-50 border-pink-200 text-pink-700')
                                            : (isDark ? 'bg-[#25262b] border-gray-800 hover:border-gray-700' : 'bg-white border-gray-200 hover:border-gray-300')
                                        }
                                    `}
                                    style={{ fontFamily: font.value }}
                                >
                                    <span className="font-medium">{font.name}</span>
                                    <p className="text-sm opacity-70 mt-1">The quick brown fox jumps over the lazy dog.</p>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Font Size Section */}
                    <section>
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <Scaling className="text-green-500" size={24} />
                            Global Font Size
                        </h2>
                        <div className={`border rounded-xl p-6 ${isDark ? 'bg-[#25262b] border-gray-800' : 'bg-white border-gray-200'}`}>
                            <p className={`text-sm mb-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                Adjusting this will scale the size of text and UI elements across the entire operating system.
                            </p>

                            <div className="flex flex-col gap-4">
                                {FONT_SIZES.map((size) => (
                                    <label key={size.id} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors
                                            ${settings.fontSize === size.value
                                                ? 'border-green-500'
                                                : (isDark ? 'border-gray-600 group-hover:border-green-400' : 'border-gray-300 group-hover:border-green-400')
                                            }
                                        `}>
                                            {settings.fontSize === size.value && (
                                                <div className="w-2.5 h-2.5 bg-green-500 rounded-full" />
                                            )}
                                        </div>
                                        <input
                                            type="radio"
                                            name="fontSize"
                                            value={size.value}
                                            checked={settings.fontSize === size.value}
                                            onChange={() => updateSetting('fontSize', size.value)}
                                            className="hidden"
                                        />
                                        <span className="font-medium" style={{ fontSize: size.value }}>{size.name}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {/* Dock Size Section */}
                    <section>
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <LayoutGrid className="text-blue-500" size={24} />
                            Dock Icon Size
                        </h2>
                        <div className={`border rounded-xl p-6 h-full ${isDark ? 'bg-[#25262b] border-gray-800' : 'bg-white border-gray-200'}`}>
                            <p className={`text-sm mb-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                Adjust the size of the application icons in the desktop dock.
                            </p>

                            <div className="flex flex-col gap-4">
                                {DOCK_SIZES.map((size) => (
                                    <label key={size.id} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors
                                            ${settings.dockSize === size.value
                                                ? 'border-blue-500'
                                                : (isDark ? 'border-gray-600 group-hover:border-blue-400' : 'border-gray-300 group-hover:border-blue-400')
                                            }
                                        `}>
                                            {settings.dockSize === size.value && (
                                                <div className="w-2.5 h-2.5 bg-blue-500 rounded-full" />
                                            )}
                                        </div>
                                        <input
                                            type="radio"
                                            name="dockSize"
                                            value={size.value}
                                            checked={settings.dockSize === size.value}
                                            onChange={() => updateSetting('dockSize', size.value)}
                                            className="hidden"
                                        />
                                        <span className="font-medium">{size.name}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Appearance Section */}
                    <section>
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            {settings.isDarkMode ? <Moon className="text-indigo-500" size={24} /> : <Sun className="text-yellow-500" size={24} />}
                            Appearance (Theme)
                        </h2>
                        <div className="flex gap-4">
                            <button
                                onClick={() => updateSetting('isDarkMode', false)}
                                className={`flex-1 p-4 rounded-xl border-2 flex items-center justify-center gap-3 transition-colors shadow-sm
                                    ${!isDark ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : `border-gray-800 hover:border-gray-700 bg-[#25262b] text-gray-200`}
                                `}
                            >
                                <Sun size={20} />
                                <span className="font-medium">Light Mode</span>
                            </button>
                            <button
                                onClick={() => updateSetting('isDarkMode', true)}
                                className={`flex-1 p-4 rounded-xl border-2 flex items-center justify-center gap-3 transition-colors shadow-sm
                                    ${isDark ? 'border-indigo-500 bg-indigo-500/10 text-indigo-300' : `border-gray-200 hover:border-gray-300 bg-white text-gray-800`}
                                `}
                            >
                                <Moon size={20} />
                                <span className="font-medium">Dark Mode</span>
                            </button>
                        </div>
                    </section>
                </div>

            </div>
        </div>
    );
}
