import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward, Shuffle, Repeat, Heart } from 'lucide-react';

const VIDEOS = [
    {
        id: 1,
        title: "Big Buck Bunny",
        artist: "Blender Foundation",
        genre: "Animation",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Big_buck_bunny_poster_big.jpg/400px-Big_buck_bunny_poster_big.jpg",
        src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        duration: "9:56",
        color: "#f97316"
    },
    {
        id: 2,
        title: "Elephant Dream",
        artist: "Blender Foundation",
        genre: "Animation",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Elephants_Dream_s5_both.jpg/400px-Elephants_Dream_s5_both.jpg",
        src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        duration: "10:54",
        color: "#8b5cf6"
    },
    {
        id: 3,
        title: "For Bigger Blazes",
        artist: "Google",
        genre: "Short Film",
        thumbnail: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400",
        src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        duration: "0:15",
        color: "#ef4444"
    },
    {
        id: 4,
        title: "Subaru on the Road",
        artist: "Google",
        genre: "Documentary",
        thumbnail: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400",
        src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
        duration: "1:02",
        color: "#0ea5e9"
    },
    {
        id: 5,
        title: "Tears of Steel",
        artist: "Blender Foundation",
        genre: "Sci-Fi Short",
        thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400",
        src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        duration: "12:14",
        color: "#10b981"
    },
];

function formatTime(seconds) {
    if (!isFinite(seconds) || isNaN(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
}

export function VideoPlayerApp() {
    const [current, setCurrent] = useState(VIDEOS[0]);
    const [playing, setPlaying] = useState(false);
    const [muted, setMuted] = useState(false);
    const [volume, setVolume] = useState(0.8);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [liked, setLiked] = useState({});
    const [showControls, setShowControls] = useState(true);
    const [dragging, setDragging] = useState(false);
    const videoRef = useRef(null);
    const controlsTimer = useRef(null);
    const seekBarRef = useRef(null);

    useEffect(() => {
        const v = videoRef.current;
        if (!v) return;
        v.volume = volume;
        v.muted = muted;
    }, [volume, muted]);

    useEffect(() => {
        setPlaying(false);
        setProgress(0);
        setCurrentTime(0);
        if (videoRef.current) videoRef.current.load();
    }, [current]);

    const resetControlsTimer = () => {
        setShowControls(true);
        clearTimeout(controlsTimer.current);
        if (playing) controlsTimer.current = setTimeout(() => setShowControls(false), 2800);
    };

    const togglePlay = () => {
        const v = videoRef.current;
        if (!v) return;
        if (playing) v.pause(); else v.play();
        setPlaying(!playing);
        resetControlsTimer();
    };

    const handleTimeUpdate = () => {
        const v = videoRef.current;
        if (!v || !v.duration) return;
        setCurrentTime(v.currentTime);
        if (!dragging) setProgress((v.currentTime / v.duration) * 100);
    };

    const seek = (e) => {
        const bar = seekBarRef.current;
        if (!bar || !videoRef.current) return;
        const rect = bar.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        videoRef.current.currentTime = ratio * (videoRef.current.duration || 0);
        setProgress(ratio * 100);
    };

    const playIndex = (idx) => setCurrent(VIDEOS[((idx % VIDEOS.length) + VIDEOS.length) % VIDEOS.length]);
    const currentIdx = VIDEOS.findIndex(v => v.id === current.id);

    return (
        <div className="h-full w-full flex overflow-hidden" style={{ background: '#0d0d0d' }}>

            {/* Left: Player Area */}
            <div className="flex-1 flex flex-col relative min-w-0" onMouseMove={resetControlsTimer}>

                {/* Video Canvas */}
                <div
                    className="flex-1 relative bg-black flex items-center justify-center overflow-hidden"
                    onClick={togglePlay}
                    style={{ cursor: 'pointer' }}
                >
                    {/* Ambient glow behind video */}
                    <div className="absolute inset-0 opacity-30" style={{
                        background: `radial-gradient(circle at 50% 50%, ${current.color}40 0%, transparent 70%)`
                    }} />

                    <video
                        ref={videoRef}
                        src={current.src}
                        className="max-h-full max-w-full relative z-10"
                        style={{ objectFit: 'contain' }}
                        onTimeUpdate={handleTimeUpdate}
                        onLoadedMetadata={e => setDuration(e.target.duration)}
                        onEnded={() => { setPlaying(false); setProgress(0); }}
                        playsInline
                    />

                    {/* Big play/pause overlay - fades in on pause */}
                    <div
                        className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
                        style={{ opacity: (!playing && showControls) ? 1 : 0, transition: 'opacity 0.3s' }}
                    >
                        <div className="w-20 h-20 rounded-full flex items-center justify-center"
                            style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.25)' }}>
                            <Play size={32} fill="white" className="ml-1" />
                        </div>
                    </div>
                </div>

                {/* Controls Bar - slides in/out */}
                <div
                    style={{
                        background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 60%, transparent 100%)',
                        opacity: showControls ? 1 : 0,
                        transform: showControls ? 'translateY(0)' : 'translateY(8px)',
                        transition: 'opacity 0.4s, transform 0.4s',
                        padding: '24px 20px 16px',
                    }}
                >
                    {/* Title */}
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <h3 className="text-white font-bold text-lg leading-tight">{current.title}</h3>
                            <p className="text-white/50 text-sm mt-0.5">{current.artist} · {current.genre}</p>
                        </div>
                        <button
                            onClick={(e) => { e.stopPropagation(); setLiked(l => ({ ...l, [current.id]: !l[current.id] })); }}
                            className="transition-all"
                        >
                            <Heart
                                size={20}
                                fill={liked[current.id] ? '#ef4444' : 'none'}
                                className={liked[current.id] ? 'text-red-500 scale-110' : 'text-white/40'}
                                style={{ transition: 'all 0.2s' }}
                            />
                        </button>
                    </div>

                    {/* Seek bar */}
                    <div
                        ref={seekBarRef}
                        className="w-full h-1 rounded-full mb-2 cursor-pointer relative group"
                        style={{ background: 'rgba(255,255,255,0.15)' }}
                        onClick={seek}
                        onMouseDown={() => setDragging(true)}
                        onMouseUp={() => setDragging(false)}
                    >
                        <div
                            className="h-full rounded-full relative transition-none"
                            style={{
                                width: `${progress}%`,
                                background: `linear-gradient(to right, ${current.color}, ${current.color}cc)`
                            }}
                        >
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-lg scale-0 group-hover:scale-100 transition-transform" />
                        </div>
                    </div>

                    {/* Time */}
                    <div className="flex justify-between text-xs text-white/40 mb-4">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                    </div>

                    {/* Controls Row */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <button onClick={() => setMuted(!muted)} className="text-white/50 hover:text-white transition-colors">
                                {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                            </button>
                            <input
                                type="range" min={0} max={1} step={0.05}
                                value={muted ? 0 : volume}
                                onChange={e => { setVolume(+e.target.value); setMuted(false); }}
                                className="w-20 h-0.5 rounded-full appearance-none cursor-pointer"
                                style={{ accentColor: current.color }}
                            />
                        </div>

                        <div className="flex items-center gap-4">
                            <button onClick={() => playIndex(currentIdx - 1)} className="text-white/60 hover:text-white transition-colors">
                                <SkipBack size={20} />
                            </button>
                            <button
                                onClick={togglePlay}
                                className="w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-transform hover:scale-105 active:scale-95"
                                style={{ background: `linear-gradient(135deg, ${current.color}, ${current.color}99)` }}
                            >
                                {playing
                                    ? <Pause size={20} fill="white" stroke="none" />
                                    : <Play size={20} fill="white" stroke="none" className="ml-0.5" />
                                }
                            </button>
                            <button onClick={() => playIndex(currentIdx + 1)} className="text-white/60 hover:text-white transition-colors">
                                <SkipForward size={20} />
                            </button>
                        </div>

                        <div className="flex items-center gap-3">
                            <button className="text-white/30 hover:text-white/70 transition-colors">
                                <Shuffle size={15} />
                            </button>
                            <button className="text-white/30 hover:text-white/70 transition-colors">
                                <Repeat size={15} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Playlist */}
            <div className="w-60 flex-shrink-0 flex flex-col overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)', borderLeft: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="px-4 py-4 flex-shrink-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                    <p className="text-white font-bold text-sm">Up Next</p>
                    <p className="text-white/30 text-xs mt-0.5">{VIDEOS.length} videos</p>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {VIDEOS.map((v, i) => {
                        const isActive = current.id === v.id;
                        return (
                            <button
                                key={v.id}
                                onClick={() => setCurrent(v)}
                                className="w-full flex gap-3 items-center px-4 py-3 text-left transition-all duration-200"
                                style={{
                                    background: isActive ? `${v.color}18` : 'transparent',
                                    borderLeft: isActive ? `3px solid ${v.color}` : '3px solid transparent',
                                }}
                                onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                                onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
                            >
                                <div className="relative flex-shrink-0">
                                    <img
                                        src={v.thumbnail}
                                        alt={v.title}
                                        className="w-14 h-10 object-cover rounded-lg"
                                    />
                                    {isActive && playing && (
                                        <div className="absolute inset-0 flex items-center justify-center rounded-lg" style={{ background: `${v.color}60` }}>
                                            <div className="flex gap-0.5 items-end h-4">
                                                {[1, 2, 3].map(b => (
                                                    <div key={b} className="w-0.5 rounded-full bg-white animate-pulse" style={{ height: `${40 + b * 20}%`, animationDelay: `${b * 0.15}s` }} />
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-semibold truncate" style={{ color: isActive ? v.color : 'rgba(255,255,255,0.85)' }}>{v.title}</p>
                                    <p className="text-xs text-white/30 mt-0.5">{v.duration}</p>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
