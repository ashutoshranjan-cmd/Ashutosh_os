import React, { useState } from 'react';
import { ExternalLink, Github, Linkedin, Globe, Code2, Mail, Youtube, Twitter, ArrowRight, Star, Sparkles, Search, X, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';

const BOOKMARKS = [
    {
        category: "Professional",
        gradient: "from-blue-500 to-indigo-600",
        lightBg: "bg-blue-50",
        items: [
            {
                title: "LinkedIn",
                desc: "Professional profile & network",
                url: "https://www.linkedin.com/in/ashutosh-ranjan-a2087b203/",
                icon: Linkedin,
                gradient: "from-[#0077B5] to-[#00A0DC]",
                iconColor: "#fff"
            },
            {
                title: "GitHub",
                desc: "Open source code & projects",
                url: "https://github.com/ashutoshranjan-cmd",
                icon: Github,
                gradient: "from-[#24292F] to-[#3d3d3d]",
                iconColor: "#fff"
            },
            {
                title: "Portfolio",
                desc: "You're looking at it! 🍍",
                url: "https://ashutosh-ranjan-portfolio.netlify.app/",
                icon: Star,
                gradient: "from-violet-500 to-purple-600",
                iconColor: "#fff"
            },
        ]
    },
    {
        category: "My Projects",
        gradient: "from-emerald-500 to-teal-600",
        items: [
            {
                title: "RAG Assistant",
                desc: "AI Document QA — FastAPI + FAISS + Gemini",
                url: "https://github.com/ashutoshranjan-cmd/RAG_assistant",
                icon: Code2,
                gradient: "from-emerald-500 to-green-600",
                iconColor: "#fff"
            },
            {
                title: "ShopVibe",
                desc: "MERN e-commerce with PayPal & Google login",
                url: "https://shop-vibe-ecom.netlify.app/",
                icon: Code2,
                gradient: "from-cyan-500 to-blue-600",
                iconColor: "#fff"
            },
            {
                title: "Language Quiz App",
                desc: "Google Translate API · TypeScript · MongoDB",
                url: "https://translate-frontend-host.vercel.app/",
                icon: Code2,
                gradient: "from-orange-500 to-pink-600",
                iconColor: "#fff"
            },
            {
                title: "MeetSpace",
                desc: "WebRTC video conferencing & screen sharing",
                url: "https://meet0space.netlify.app/",
                icon: Code2,
                gradient: "from-purple-500 to-indigo-600",
                iconColor: "#fff"
            },
        ]
    },
    {
        category: "Connect",
        gradient: "from-pink-500 to-rose-600",
        items: [
            {
                title: "Email",
                desc: "kumarashu493@gmail.com",
                url: "mailto:kumarashu493@gmail.com",
                icon: Mail,
                gradient: "from-rose-500 to-red-600",
                iconColor: "#fff"
            },
            {
                title: "LeetCode",
                desc: "500+ DSA problems solved",
                url: "https://leetcode.com/u/kumarashu493/",
                icon: Code2,
                gradient: "from-amber-500 to-orange-600",
                iconColor: "#fff"
            },
        ]
    },
    {
        category: "Resources",
        gradient: "from-amber-500 to-orange-600",
        items: [
            {
                title: "MDN Docs",
                desc: "Web development reference",
                url: "https://developer.mozilla.org",
                icon: BookOpen,
                gradient: "from-amber-500 to-orange-500",
                iconColor: "#fff"
            },
        ]
    }
];

export function BrowserApp() {
    const [search, setSearch] = useState('');
    const [url, setUrl] = useState('');
    const [iframeUrl, setIframeUrl] = useState(null);
    const [history, setHistory] = useState([]);
    const [histIdx, setHistIdx] = useState(-1);

    const allItems = BOOKMARKS.flatMap(b => b.items.map(i => ({ ...i, cat: b.category })));
    const filtered = search.trim()
        ? allItems.filter(i =>
            [i.title, i.desc, i.cat].some(t => t.toLowerCase().includes(search.toLowerCase()))
        )
        : null;

    const navigate = (target) => {
        let finalUrl = target.trim();
        if (!finalUrl) return;
        if (!finalUrl.startsWith('http')) finalUrl = 'https://' + finalUrl;
        // open externally since iframes are usually blocked
        window.open(finalUrl, '_blank', 'noopener,noreferrer');
        setUrl(finalUrl);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate(url);
    };

    return (
        <div className="h-full w-full flex flex-col overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a3e 100%)' }}>

            {/* Chrome-Style Address Bar */}
            <div style={{ background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.08)' }} className="px-4 py-2.5 flex items-center gap-3 flex-shrink-0">
                {/* Nav buttons */}
                <button onClick={() => navigate('https://google.com')} className="w-7 h-7 rounded-full flex items-center justify-center transition-colors" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    <ChevronLeft size={14} className="text-white/70" />
                </button>
                <button className="w-7 h-7 rounded-full flex items-center justify-center transition-colors" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    <ChevronRight size={14} className="text-white/70" />
                </button>

                {/* Address bar */}
                <form onSubmit={handleSubmit} className="flex-1 flex items-center gap-2">
                    <div className="flex-1 flex items-center rounded-xl px-3 py-1.5 gap-2" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.12)' }}>
                        <Globe size={13} className="text-white/40 flex-shrink-0" />
                        <input
                            type="text"
                            value={search || url}
                            onChange={e => { setSearch(e.target.value); setUrl(e.target.value); }}
                            placeholder="Search bookmarks or enter a URL..."
                            className="flex-1 bg-transparent text-sm outline-none text-white placeholder-white/30"
                        />
                        {(search || url) && (
                            <button type="button" onClick={() => { setSearch(''); setUrl(''); }} className="text-white/30 hover:text-white/70">
                                <X size={13} />
                            </button>
                        )}
                    </div>
                    <button type="submit"
                        className="px-4 py-1.5 rounded-lg text-sm font-semibold transition-all text-white"
                        style={{ background: 'linear-gradient(135deg, #6C47FF, #9b59b6)' }}
                    >
                        Go
                    </button>
                </form>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
                {filtered ? (
                    /* Search Results */
                    <div>
                        <p className="text-white/40 text-xs mb-4">{filtered.length} result{filtered.length !== 1 ? 's' : ''} for "{search}"</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {filtered.map((item, i) => <BookmarkCard key={i} item={item} onNavigate={navigate} />)}
                            {filtered.length === 0 && (
                                <div className="col-span-2 text-center py-16">
                                    <Globe size={44} className="mx-auto mb-3 text-white/10" />
                                    <p className="text-white/30 text-sm">No bookmarks match. Press <b className="text-white/50">Go</b> to open as a URL.</p>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    /* Home Page */
                    <div>
                        {/* Greeting */}
                        <div className="text-center mb-10 mt-2">
                            <div className="text-4xl mb-3">🍍</div>
                            <h1 className="text-2xl font-bold text-white mb-1">My Links</h1>
                            <p className="text-white/40 text-sm">Quick access to profiles, projects & resources</p>
                        </div>

                        {/* Categories */}
                        <div className="flex flex-col gap-8">
                            {BOOKMARKS.map((section, si) => (
                                <div key={si}>
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className={`h-0.5 w-5 rounded bg-gradient-to-r ${section.gradient}`} />
                                        <h2 className="text-xs font-bold uppercase tracking-widest text-white/40">{section.category}</h2>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                                        {section.items.map((item, i) => <BookmarkCard key={i} item={item} onNavigate={navigate} />)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

function BookmarkCard({ item, onNavigate }) {
    const Icon = item.icon;
    return (
        <button
            onClick={() => onNavigate(item.url)}
            className="group flex items-center gap-4 p-4 rounded-2xl text-left w-full transition-all duration-200 hover:scale-[1.02] hover:shadow-2xl"
            style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.10)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
        >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                <Icon size={22} color={item.iconColor} />
            </div>
            <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-white truncate">{item.title}</p>
                <p className="text-xs text-white/40 truncate mt-0.5">{item.desc}</p>
            </div>
            <ArrowRight size={14} className="text-white/20 group-hover:text-white/60 group-hover:translate-x-1 transition-all flex-shrink-0" />
        </button>
    );
}
