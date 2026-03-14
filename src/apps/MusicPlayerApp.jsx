import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Rewind, FastForward, Volume2, VolumeX, Repeat, Shuffle, Disc3, Music, Heart, Download } from 'lucide-react';

const TRACKS = [
    {
        id: 1,
        title: 'Lofi Study Beats',
        artist: 'Chillhop Music',
        cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&q=80&w=200&h=200',
        url: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3'
    },
    {
        id: 2,
        title: 'Cyberpunk City',
        artist: 'Synthwave Dreams',
        cover: 'https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?auto=format&fit=crop&q=80&w=200&h=200',
        url: 'https://cdn.pixabay.com/download/audio/2021/11/25/audio_91b3cbce25.mp3?filename=cyberpunk-2099-10701.mp3'
    },
    {
        id: 3,
        title: 'Sunset Drive',
        artist: 'Chillout Lounge',
        cover: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5f4dc?auto=format&fit=crop&q=80&w=200&h=200',
        url: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=sunset-vibes-110091.mp3'
    },
    {
        id: 4,
        title: 'Deep Focus',
        artist: 'Ambient Mind',
        cover: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=200&h=200',
        url: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_985f7ea13d.mp3?filename=deep-meditation-192828.mp3'
    }
];

const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export function MusicPlayerApp() {
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(0.7);
    const [isMuted, setIsMuted] = useState(false);

    // Playback modes
    const [isRepeating, setIsRepeating] = useState(false);
    const [isShuffling, setIsShuffling] = useState(false);
    const [likedTracks, setLikedTracks] = useState(new Set());

    const audioRef = useRef(null);
    const progressBarRef = useRef(null);

    const currentTrack = TRACKS[currentTrackIndex];

    // Initialize Audio Element
    useEffect(() => {
        if (!audioRef.current) {
            audioRef.current = new Audio();
            // Handle when Audio ends
            audioRef.current.addEventListener('ended', handleTrackEnd);
            // Handle time updates
            audioRef.current.addEventListener('timeupdate', () => {
                setCurrentTime(audioRef.current.currentTime);
            });
            // Handle metadata load for duration
            audioRef.current.addEventListener('loadedmetadata', () => {
                setDuration(audioRef.current.duration);
            });
        }

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.src = '';
            }
        };
    }, []);

    // Load track when index changes
    useEffect(() => {
        if (audioRef.current) {
            const wasPlaying = !audioRef.current.paused || isPlaying;
            audioRef.current.src = currentTrack.url;
            audioRef.current.volume = isMuted ? 0 : volume;

            if (wasPlaying) {
                audioRef.current.play().catch(e => console.log('Autoplay blocked', e));
                setIsPlaying(true);
            }
        }
    }, [currentTrackIndex]);

    // Volume monitor
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = isMuted ? 0 : volume;
        }
    }, [volume, isMuted]);

    const handleTrackEnd = () => {
        if (isRepeating) {
            audioRef.current.currentTime = 0;
            audioRef.current.play();
        } else {
            handleNext();
        }
    };

    const togglePlayPause = () => {
        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play().catch(e => console.log('Play blocked', e));
            setIsPlaying(true);
        }
    };

    const handleNext = () => {
        if (isShuffling) {
            let nextIndex;
            do {
                nextIndex = Math.floor(Math.random() * TRACKS.length);
            } while (nextIndex === currentTrackIndex && TRACKS.length > 1);
            setCurrentTrackIndex(nextIndex);
        } else {
            setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
        }
    };

    const handlePrev = () => {
        if (audioRef.current.currentTime > 3) {
            // Restart current track if we're a few seconds in
            audioRef.current.currentTime = 0;
        } else {
            setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
        }
    };

    const handleSeekBackward = () => {
        if (audioRef.current) {
            audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 10);
            setCurrentTime(audioRef.current.currentTime);
        }
    };

    const handleSeekForward = () => {
        if (audioRef.current) {
            audioRef.current.currentTime = Math.min(duration, audioRef.current.currentTime + 10);
            setCurrentTime(audioRef.current.currentTime);
        }
    };

    const toggleLike = () => {
        const newLikes = new Set(likedTracks);
        if (newLikes.has(currentTrack.id)) {
            newLikes.delete(currentTrack.id);
        } else {
            newLikes.add(currentTrack.id);
        }
        setLikedTracks(newLikes);
    };

    const handleProgressClick = (e) => {
        if (!progressBarRef.current || !duration) return;

        const rect = progressBarRef.current.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;

        const newTime = percent * duration;
        audioRef.current.currentTime = newTime;
        setCurrentTime(newTime);
    };

    return (
        <div className="flex w-full h-full bg-[#1e1e24] text-white font-sans overflow-hidden">
            {/* Main Player Display (Left) */}
            <div className="flex-1 p-8 flex flex-col justify-between max-w-2xl border-r border-gray-800 bg-gradient-to-b from-gray-800/40 to-black/40 relative overflow-y-auto overflow-x-hidden custom-scrollbar">

                {/* Background blurred cover */}
                <div
                    className="absolute inset-0 opacity-10 bg-cover bg-center transition-all duration-1000 ease-in-out blur-3xl"
                    style={{ backgroundImage: `url(${currentTrack.cover})` }}
                />

                {/* Top Info Header */}
                <div className="flex items-center gap-3 z-10 text-gray-300 font-medium tracking-wide">
                    <Music className="text-pink-500" size={20} />
                    <span>Now Playing</span>
                </div>

                {/* Album Art Container */}
                <div className="flex flex-col items-center justify-center flex-1 z-10 mt-6 mb-8">
                    <div className={`relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl shadow-pink-900/20 transition-transform duration-500 ease-in-out ${isPlaying ? 'scale-105' : 'scale-100'}`}>
                        <img
                            src={currentTrack.cover}
                            alt={currentTrack.title}
                            className="w-full h-full object-cover transition-opacity duration-300"
                        />
                        {/* Playback vinyl decor */}
                        {isPlaying && (
                            <div className="absolute inset-0 bg-black/10 flex items-center justify-center pointer-events-none">
                                <Disc3 size={80} className="text-white/20 animate-spin-slow" style={{ animationDuration: '4s' }} />
                            </div>
                        )}
                    </div>

                    {/* Track Details */}
                    <div className="text-center mt-8 w-full max-w-sm relative group">
                        <button
                            onClick={toggleLike}
                            className="absolute right-0 top-1/2 -translate-y-1/2 p-2 hover:scale-110 transition-transform opacity-100 md:opacity-0 md:group-hover:opacity-100"
                            title={likedTracks.has(currentTrack.id) ? "Unlike" : "Like"}
                        >
                            <Heart size={24} className={likedTracks.has(currentTrack.id) ? "text-pink-500 fill-pink-500" : "text-gray-400 hover:text-white"} />
                        </button>
                        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-orange-400 truncate pb-1 px-10">
                            {currentTrack.title}
                        </h2>
                        <p className="text-md text-gray-400 font-medium truncate mt-1">{currentTrack.artist}</p>
                    </div>
                </div>

                {/* Scrubber & Controls */}
                <div className="w-full max-w-md mx-auto z-10">
                    {/* Time & Progress Bar */}
                    <div className="flex flex-col gap-2 mb-6">
                        <div className="flex justify-between text-xs text-gray-400 font-mono font-medium">
                            <span>{formatTime(currentTime)}</span>
                            <span>{formatTime(duration)}</span>
                        </div>
                        <div
                            ref={progressBarRef}
                            onClick={handleProgressClick}
                            className="h-2 w-full bg-gray-700/50 rounded-full cursor-pointer overflow-hidden group relative"
                        >
                            <div
                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-pink-500 to-orange-500 rounded-full transition-all duration-100 ease-linear"
                                style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
                            >
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow-sm transition-opacity" />
                            </div>
                        </div>
                    </div>

                    {/* Playback Buttons */}
                    <div className="flex items-center justify-between w-full">
                        <button
                            onClick={() => setIsShuffling(!isShuffling)}
                            className={`p-2 transition-colors ${isShuffling ? 'text-pink-400' : 'text-gray-500 hover:text-white'}`}
                        >
                            <Shuffle size={20} />
                        </button>

                        <div className="flex items-center gap-3 md:gap-4">
                            <button
                                onClick={handlePrev}
                                className="p-2 text-white hover:text-pink-400 transition-colors"
                            >
                                <SkipBack fill="currentColor" size={24} />
                            </button>

                            <button
                                onClick={handleSeekBackward}
                                className="p-2 text-gray-400 hover:text-white transition-colors"
                                title="Rewind 10s"
                            >
                                <Rewind fill="currentColor" size={20} />
                            </button>

                            <button
                                onClick={togglePlayPause}
                                className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center bg-white text-black rounded-full hover:scale-105 transition-transform shadow-lg shadow-white/10"
                            >
                                {isPlaying ? <Pause fill="currentColor" size={28} /> : <Play fill="currentColor" size={28} className="translate-x-0.5" />}
                            </button>

                            <button
                                onClick={handleSeekForward}
                                className="p-2 text-gray-400 hover:text-white transition-colors"
                                title="Forward 10s"
                            >
                                <FastForward fill="currentColor" size={20} />
                            </button>

                            <button
                                onClick={handleNext}
                                className="p-2 text-white hover:text-pink-400 transition-colors"
                            >
                                <SkipForward fill="currentColor" size={24} />
                            </button>
                        </div>

                        <button
                            onClick={() => setIsRepeating(!isRepeating)}
                            className={`p-2 transition-colors ${isRepeating ? 'text-pink-400' : 'text-gray-500 hover:text-white'}`}
                        >
                            <Repeat size={20} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Playlist Sidebar (Right) */}
            <div className="w-64 md:w-80 flex-shrink-0 bg-[#1e1e24] flex flex-col pt-8 overflow-y-auto overflow-x-hidden custom-scrollbar">
                <div className="px-6 mb-6 flex-shrink-0">
                    <h3 className="text-xl font-bold text-white mb-1">Playlist</h3>
                    <p className="text-sm text-gray-400">{TRACKS.length} Tracks</p>
                </div>

                <div className="flex-1 overflow-y-auto px-4 pb-4">
                    <div className="flex flex-col gap-2">
                        {TRACKS.map((track, idx) => (
                            <div
                                key={track.id}
                                onClick={() => setCurrentTrackIndex(idx)}
                                className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all group
                                    ${currentTrackIndex === idx
                                        ? 'bg-gray-800/80 border border-gray-700/50 shadow-md'
                                        : 'hover:bg-gray-800/40 border border-transparent'
                                    }
                                `}
                            >
                                <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                                    <img src={track.cover} alt={track.title} className="w-full h-full object-cover" />
                                    {currentTrackIndex === idx && isPlaying && (
                                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                            {/* Simple JS-based visualizer bars */}
                                            <div className="flex gap-0.5 items-end h-4">
                                                <div className="w-1 bg-pink-500 rounded-t-sm animate-[bounce_1s_infinite]" />
                                                <div className="w-1 bg-pink-500 rounded-t-sm animate-[bounce_1.2s_infinite]" />
                                                <div className="w-1 bg-pink-500 rounded-t-sm animate-[bounce_0.8s_infinite]" />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-col min-w-0 flex-1">
                                    <span className={`font-bold truncate text-sm ${currentTrackIndex === idx ? 'text-pink-400' : 'text-gray-200 group-hover:text-white'}`}>
                                        {track.title}
                                    </span>
                                    <span className="text-xs text-gray-500 truncate font-medium">
                                        {track.artist}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Volume Control & Download Bottom Bar */}
                <div className="p-6 border-t border-gray-800/80 bg-gray-900/30 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <a
                            href={currentTrack.url}
                            download={currentTrack.title}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors p-1"
                            title="Download Track"
                        >
                            <Download size={18} />
                        </a>

                        <div className="w-px h-4 bg-gray-700 mx-1"></div>

                        <button
                            onClick={() => setIsMuted(!isMuted)}
                            className="text-gray-400 hover:text-white transition-colors p-1"
                            title={isMuted ? "Unmute" : "Mute"}
                        >
                            {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                        </button>

                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={isMuted ? 0 : volume}
                            onChange={(e) => {
                                setVolume(parseFloat(e.target.value));
                                if (isMuted) setIsMuted(false);
                            }}
                            className="w-full h-1.5 bg-gray-700 rounded-full appearance-none outline-none overflow-hidden cursor-pointer"
                            style={{
                                background: `linear-gradient(to right, #ec4899 ${(isMuted ? 0 : volume) * 100}%, #374151 ${(isMuted ? 0 : volume) * 100}%)`
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
