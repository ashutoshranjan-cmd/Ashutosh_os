import React, { useState } from 'react';
import { Download, Star, Smartphone, ExternalLink, ChevronRight, Search, Sparkles } from 'lucide-react';

/* ─── Your Mobile Apps ─────────────────────────────────────────────────────────
 *  To add a real APK, set apkUrl to the direct download link (Google Drive, 
 *  GitHub Releases, your CDN, etc.)
 *  Example: apkUrl: "https://drive.google.com/uc?export=download&id=FILE_ID"
 * ────────────────────────────────────────────────────────────────────────────── */
const MY_APPS = [
    {
        id: 1,
        name: "SiksaPath",
        tagline: "School Management SaaS Platform",
        description: "A Laravel SaaS platform used by schools for academic management. Supports student management, academic data, and administrative workflows. Deployed and configured on a Linux VPS server.",
        category: "Productivity",
        version: "1.0.0",
        size: "N/A",
        rating: 4.8,
        reviews: 45,
        screenshots: [
            "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=200&h=400&fit=crop",
            "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=200&h=400&fit=crop",
        ],
        icon: "https://img.icons8.com/fluency/96/school.png",
        gradient: "from-blue-500 to-indigo-600",
        apkUrl: null,
        githubUrl: "https://siksapath.com/",
        tags: ["Laravel", "Linux", "VPS"],
        featured: true,
    },
    {
        id: 2,
        name: "BuyyBox",
        tagline: "Multi-Service B2B Commerce",
        description: "A B2B SaaS commerce platform for sellers and manufacturers. Implements Shopify-style store management with recharge, payments, flight and hotel booking. Includes wallet system and multi-vendor marketplace.",
        category: "Shopping",
        version: "2.0.0",
        size: "N/A",
        rating: 4.9,
        reviews: 80,
        screenshots: [
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=400&fit=crop",
            "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=200&h=400&fit=crop",
        ],
        icon: "https://img.icons8.com/fluency/96/shopping-cart.png",
        gradient: "from-pink-500 to-rose-600",
        apkUrl: null,
        githubUrl: "https://www.buyybox.com/",
        tags: ["B2B", "SaaS", "Commerce"],
        featured: true,
    },
    {
        id: 3,
        name: "RAG Assistant",
        tagline: "AI-Powered Document QA System",
        description: "Chat with your PDF documents using AI. Built on Retrieval Augmented Generation (RAG) with FastAPI, FAISS vector search, and Gemini for intelligent, context-aware answers.",
        category: "AI Tools",
        version: "1.2.0",
        size: "15 MB",
        rating: 4.9,
        reviews: 120,
        screenshots: [
            "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=200&h=400&fit=crop",
            "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=200&h=400&fit=crop",
        ],
        icon: "https://img.icons8.com/fluency/96/artificial-intelligence.png",
        gradient: "from-violet-500 to-purple-700",
        apkUrl: null,
        githubUrl: "https://github.com/ashutoshranjan-cmd/RAG_assistant",
        tags: ["FastAPI", "FAISS", "Gemini API"],
        featured: true,
    },
];

const CATEGORIES = ["All", "Productivity", "Shopping", "AI Tools"];

function StarRating({ rating, small }) {
    const size = small ? 11 : 13;
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map(i => (
                <Star
                    key={i}
                    size={size}
                    fill={i <= Math.round(rating) ? '#f59e0b' : 'none'}
                    stroke={i <= Math.round(rating) ? '#f59e0b' : '#6b7280'}
                />
            ))}
        </div>
    );
}

function AppDetailModal({ app, onClose }) {
    const handleDownload = () => {
        if (app.apkUrl) {
            const a = document.createElement('a');
            a.href = app.apkUrl;
            a.download = `${app.name.replace(/\s+/g, '-').toLowerCase()}-v${app.version}.apk`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        } else {
            window.open(app.githubUrl, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
            onClick={onClose}
        >
            <div
                className="w-full max-w-lg rounded-2xl overflow-hidden"
                style={{
                    background: 'linear-gradient(160deg, #1a1a2e 0%, #16213e 100%)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    maxHeight: '85vh',
                    overflowY: 'auto',
                    animation: 'macWindowOpen 0.28s cubic-bezier(0.34,1.56,0.64,1) forwards',
                }}
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className={`p-6 bg-gradient-to-r ${app.gradient}`}>
                    <div className="flex items-center gap-4">
                        <img src={app.icon} alt={app.name} className="w-20 h-20 rounded-2xl shadow-2xl" />
                        <div>
                            <h2 className="text-2xl font-bold text-white">{app.name}</h2>
                            <p className="text-white/70 text-sm mt-0.5">{app.tagline}</p>
                            <div className="flex items-center gap-2 mt-2">
                                <StarRating rating={app.rating} />
                                <span className="text-white/60 text-xs">{app.rating} · {app.reviews} ratings</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Screenshots */}
                <div className="flex gap-3 p-5 overflow-x-auto">
                    {app.screenshots.map((src, i) => (
                        <img key={i} src={src} alt="screenshot" className="h-40 w-24 object-cover rounded-xl flex-shrink-0 border border-white/10" />
                    ))}
                </div>

                {/* Info */}
                <div className="px-5 pb-3">
                    <p className="text-white/70 text-sm leading-relaxed">{app.description}</p>

                    <div className="flex gap-2 flex-wrap mt-4">
                        {app.tags.map(t => (
                            <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-white/60">{t}</span>
                        ))}
                    </div>

                    <div className="grid grid-cols-3 gap-3 mt-5">
                        {[
                            ['Version', app.version],
                            ['Size', app.size],
                            ['Category', app.category],
                        ].map(([label, value]) => (
                            <div key={label} className="text-center p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                <p className="text-xs text-white/40 mb-1">{label}</p>
                                <p className="text-sm font-semibold text-white">{value}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div className="p-5 pt-3 flex gap-3">
                    <button
                        onClick={handleDownload}
                        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white transition-all hover:opacity-90 active:scale-95"
                        style={{
                            background: `linear-gradient(135deg, var(--from), var(--to))`,
                            backgroundImage: `linear-gradient(135deg, ${app.gradient.includes('blue') ? '#3b82f6' : app.gradient.includes('pink') ? '#ec4899' : app.gradient.includes('green') ? '#22c55e' : '#8b5cf6'}, ${app.gradient.includes('indigo') ? '#6366f1' : app.gradient.includes('rose') ? '#f43f5e' : app.gradient.includes('teal') ? '#14b8a6' : '#7c3aed'})`
                        }}
                    >
                        <Download size={18} />
                        {app.apkUrl ? 'Download APK' : 'View Live'}
                    </button>
                    <a
                        href={app.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-3 rounded-xl flex items-center gap-1.5 text-sm font-semibold text-white/70 hover:text-white transition-colors"
                        style={{ background: 'rgba(255,255,255,0.07)' }}
                    >
                        <ExternalLink size={15} />
                        Live
                    </a>
                </div>
            </div>
        </div>
    );
}

export function AppStoreApp() {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [selectedApp, setSelectedApp] = useState(null);

    const featured = MY_APPS.filter(a => a.featured);
    const filtered = MY_APPS.filter(a => {
        const matchCat = category === 'All' || a.category === category;
        const matchSearch = !search || [a.name, a.tagline, a.category, ...a.tags].some(
            t => t.toLowerCase().includes(search.toLowerCase())
        );
        return matchCat && matchSearch;
    });

    const handleDownload = (e, app) => {
        e.stopPropagation();
        if (app.apkUrl) {
            const a = document.createElement('a');
            a.href = app.apkUrl;
            a.download = `${app.name.replace(/\s+/g, '-').toLowerCase()}-v${app.version}.apk`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        } else {
            window.open(app.githubUrl, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <div className="h-full w-full flex flex-col overflow-hidden" style={{ background: 'linear-gradient(160deg, #0a0a18 0%, #111128 100%)' }}>

            {/* Header */}
            <div className="px-5 pt-5 pb-3 flex-shrink-0">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-2xl font-black text-white tracking-tight">App Store</h1>
                        <p className="text-white/40 text-xs mt-0.5">Apps by Ashutosh Ranjan</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #007AFF, #5856D6)' }}>
                        <Smartphone size={20} className="text-white" />
                    </div>
                </div>

                {/* Search */}
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl mb-4" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <Search size={14} className="text-white/30 flex-shrink-0" />
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search apps..."
                        className="flex-1 bg-transparent text-sm text-white placeholder-white/25 outline-none"
                    />
                </div>

                {/* Category tabs */}
                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setCategory(cat)}
                            className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                            style={{
                                background: category === cat ? 'linear-gradient(135deg, #007AFF, #5856D6)' : 'rgba(255,255,255,0.08)',
                                color: category === cat ? 'white' : 'rgba(255,255,255,0.5)',
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-5 pb-5">

                {/* Featured Banner — only without search/filter */}
                {!search && category === 'All' && (
                    <div className="mb-6">
                        <div className="flex items-center gap-2 mb-3">
                            <Sparkles size={14} className="text-amber-400" />
                            <span className="text-xs font-bold uppercase tracking-widest text-white/40">Featured Apps</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {featured.map(app => (
                                <button
                                    key={app.id}
                                    onClick={() => setSelectedApp(app)}
                                    className={`text-left p-5 rounded-2xl bg-gradient-to-br ${app.gradient} transition-all hover:scale-[1.02] hover:shadow-2xl active:scale-100`}
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <img src={app.icon} alt={app.name} className="w-14 h-14 rounded-2xl shadow-lg" />
                                        <span className="text-xs font-semibold text-white/60 bg-white/15 px-2 py-0.5 rounded-full">{app.category}</span>
                                    </div>
                                    <h3 className="font-bold text-white text-lg leading-tight">{app.name}</h3>
                                    <p className="text-white/70 text-xs mt-0.5 mb-3 line-clamp-2">{app.tagline}</p>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-1.5">
                                            <StarRating rating={app.rating} small />
                                            <span className="text-white/60 text-xs">{app.rating}</span>
                                        </div>
                                        <button
                                            onClick={e => handleDownload(e, app)}
                                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-blue-600 font-bold text-xs hover:bg-blue-50 transition-colors"
                                        >
                                            <Download size={12} />
                                            {app.apkUrl ? 'GET' : 'VIEW'}
                                        </button>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* All Apps Grid */}
                <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">
                        {search ? `Results for "${search}"` : category === 'All' ? 'All Apps' : category}
                    </p>
                    <div className="flex flex-col gap-3">
                        {filtered.map(app => (
                            <button
                                key={app.id}
                                onClick={() => setSelectedApp(app)}
                                className="w-full flex items-center gap-4 p-4 rounded-2xl text-left transition-all hover:scale-[1.01]"
                                style={{
                                    background: 'rgba(255,255,255,0.04)',
                                    border: '1px solid rgba(255,255,255,0.07)',
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
                            >
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${app.gradient} flex items-center justify-center flex-shrink-0 shadow-lg p-1.5`}>
                                    <img src={app.icon} alt={app.name} className="w-full h-full object-contain" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-white text-sm">{app.name}</span>
                                        {app.featured && (
                                            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-400/20 text-amber-400 font-semibold">FEATURED</span>
                                        )}
                                    </div>
                                    <p className="text-white/40 text-xs mt-0.5 truncate">{app.tagline}</p>
                                    <div className="flex items-center gap-2 mt-1.5">
                                        <StarRating rating={app.rating} small />
                                        <span className="text-white/30 text-xs">{app.reviews} reviews · {app.size}</span>
                                    </div>
                                </div>
                                <div className="flex-shrink-0 flex flex-col items-end gap-2">
                                    <button
                                        onClick={e => handleDownload(e, app)}
                                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-bold text-xs text-white transition-all hover:opacity-80"
                                        style={{ backgroundImage: `linear-gradient(135deg, #007AFF, #5856D6)` }}
                                    >
                                        <Download size={11} />
                                        {app.apkUrl ? 'GET' : 'VIEW'}
                                    </button>
                                    <ChevronRight size={14} className="text-white/20" />
                                </div>
                            </button>
                        ))}
                        {filtered.length === 0 && (
                            <div className="text-center py-16">
                                <Smartphone size={44} className="mx-auto mb-3 text-white/10" />
                                <p className="text-white/30 text-sm">No apps found for "{search}"</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Detail Modal */}
            {selectedApp && (
                <AppDetailModal app={selectedApp} onClose={() => setSelectedApp(null)} />
            )}
        </div>
    );
}
