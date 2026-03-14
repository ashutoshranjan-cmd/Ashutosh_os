import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Client } from '@stomp/stompjs';
import {
    Send, Wifi, WifiOff, Hash, Plus, Settings, User, Users,
    MessageCircle, Smile, Loader2, AlertCircle, ChevronDown
} from 'lucide-react';

/* ─── Configuration ───────────────────────────────────────────────────────────── */
const STOMP_BROKER_URL = 'ws://localhost:15674/ws'; // Change to your STOMP broker URL (e.g. RabbitMQ)
const DEMO_MODE_DELAY = 800; // ms before demo auto‑reply

const DEFAULT_ROOMS = [
    { id: 'general', name: 'general', icon: Hash, unread: 0 },
    { id: 'random', name: 'random', icon: Hash, unread: 0 },
    { id: 'tech-talk', name: 'tech-talk', icon: Hash, unread: 0 },
];

const DEMO_REPLIES = [
    "Hey! 👋 Welcome to AshutoshOS Chat!",
    "This is a demo chat powered by STOMP.js. In production, it connects to a real WebSocket broker.",
    "Nice message! The chat system supports rooms, timestamps, and real‑time delivery.",
    "You can switch between rooms in the sidebar. Give it a try!",
    "Fun fact: this portfolio is built entirely with React + Vite. 🚀",
    "Feel free to explore the other apps on the desktop!",
    "I'm an auto‑reply bot — connect a real STOMP broker to chat with humans.",
    "STOMP (Simple Text Oriented Messaging Protocol) works over WebSockets for real‑time messaging.",
    "Check out the Code Editor app too — it has Monaco Editor built in! 🔥",
    "Great chatting with you! 😄",
];

/* ─── Helpers ─────────────────────────────────────────────────────────────────── */
function formatTime(date) {
    return new Date(date).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function getInitials(name) {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

const avatarColors = [
    '#6366f1', '#ec4899', '#14b8a6', '#f59e0b', '#8b5cf6',
    '#ef4444', '#22c55e', '#3b82f6', '#f97316', '#06b6d4',
];

function getAvatarColor(name) {
    let hash = 0;
    for (const ch of name) hash = ch.charCodeAt(0) + ((hash << 5) - hash);
    return avatarColors[Math.abs(hash) % avatarColors.length];
}

/* ─── Main Component ──────────────────────────────────────────────────────────── */
export function ChatApp() {
    const [username, setUsername] = useState('');
    const [usernameInput, setUsernameInput] = useState('');
    const [activeRoom, setActiveRoom] = useState('general');
    const [messages, setMessages] = useState({
        general: [
            { id: 0, sender: 'AshutoshOS Bot', text: 'Welcome to #general! 🎉 This is the AshutoshOS Chat powered by STOMP.js.', time: Date.now(), system: false },
        ],
        random: [
            { id: 0, sender: 'AshutoshOS Bot', text: 'Welcome to #random! Say anything here. 🗯️', time: Date.now(), system: false },
        ],
        'tech-talk': [
            { id: 0, sender: 'AshutoshOS Bot', text: 'Welcome to #tech-talk! Discuss code, frameworks, and tech here. 💻', time: Date.now(), system: false },
        ],
    });
    const [input, setInput] = useState('');
    const [connected, setConnected] = useState(false);
    const [demoMode, setDemoMode] = useState(false);
    const [connectionStatus, setConnectionStatus] = useState('disconnected'); // 'connecting' | 'connected' | 'disconnected' | 'demo'
    const [rooms, setRooms] = useState(DEFAULT_ROOMS);

    const stompRef = useRef(null);
    const demoReplyIdx = useRef(0);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    // Auto scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, activeRoom]);

    // Focus input when room changes
    useEffect(() => {
        inputRef.current?.focus();
    }, [activeRoom]);

    // Try to connect to STOMP broker
    const connectStomp = useCallback(() => {
        setConnectionStatus('connecting');

        const client = new Client({
            brokerURL: STOMP_BROKER_URL,
            reconnectDelay: 5000,
            heartbeatIncoming: 4000,
            heartbeatOutgoing: 4000,
            connectHeaders: {},
            debug: () => { },
        });

        client.onConnect = () => {
            setConnected(true);
            setDemoMode(false);
            setConnectionStatus('connected');

            // Subscribe to each room topic
            DEFAULT_ROOMS.forEach(room => {
                client.subscribe(`/topic/${room.id}`, (message) => {
                    try {
                        const data = JSON.parse(message.body);
                        addMessage(room.id, data.sender, data.text);
                    } catch { /* ignore parse errors */ }
                });
            });
        };

        client.onStompError = () => {
            setConnected(false);
            setDemoMode(true);
            setConnectionStatus('demo');
        };

        client.onWebSocketError = () => {
            setConnected(false);
            setDemoMode(true);
            setConnectionStatus('demo');
        };

        client.onDisconnect = () => {
            setConnected(false);
            setConnectionStatus('disconnected');
        };

        try {
            client.activate();
            stompRef.current = client;
        } catch {
            setDemoMode(true);
            setConnectionStatus('demo');
        }

        // Fallback to demo mode after 3 seconds if not connected
        setTimeout(() => {
            if (!client.connected) {
                setDemoMode(true);
                setConnectionStatus('demo');
                try { client.deactivate(); } catch { /* ok */ }
            }
        }, 3000);
    }, []);

    // Connect once username is set
    useEffect(() => {
        if (!username) return;
        connectStomp();
        return () => {
            try { stompRef.current?.deactivate(); } catch { /* ok */ }
        };
    }, [username, connectStomp]);

    const addMessage = useCallback((roomId, sender, text) => {
        const msg = { id: Date.now() + Math.random(), sender, text, time: Date.now(), system: false };
        setMessages(prev => ({
            ...prev,
            [roomId]: [...(prev[roomId] || []), msg],
        }));
        // Update unread if not active room
        setRooms(prev => prev.map(r =>
            r.id === roomId && roomId !== activeRoom
                ? { ...r, unread: r.unread + 1 }
                : r
        ));
    }, [activeRoom]);

    const handleSend = () => {
        const trimmed = input.trim();
        if (!trimmed || !username) return;

        // Add user message locally
        addMessage(activeRoom, username, trimmed);

        // Send via STOMP if connected
        if (connected && stompRef.current?.connected) {
            stompRef.current.publish({
                destination: `/topic/${activeRoom}`,
                body: JSON.stringify({ sender: username, text: trimmed }),
            });
        }

        // Demo auto-reply
        if (demoMode) {
            setTimeout(() => {
                const reply = DEMO_REPLIES[demoReplyIdx.current % DEMO_REPLIES.length];
                demoReplyIdx.current++;
                addMessage(activeRoom, 'AshutoshOS Bot', reply);
            }, DEMO_MODE_DELAY + Math.random() * 600);
        }

        setInput('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleRoomSwitch = (roomId) => {
        setActiveRoom(roomId);
        setRooms(prev => prev.map(r => r.id === roomId ? { ...r, unread: 0 } : r));
    };

    const handleUsernameSubmit = (e) => {
        e.preventDefault();
        const name = usernameInput.trim();
        if (name.length >= 2) {
            setUsername(name);
        }
    };

    const roomMessages = messages[activeRoom] || [];

    /* ─── Username Prompt ──────────────────────────────────────────────────────── */
    if (!username) {
        return (
            <div className="h-full w-full flex items-center justify-center" style={{ background: 'linear-gradient(160deg, #0a0a18 0%, #111128 100%)' }}>
                <form
                    onSubmit={handleUsernameSubmit}
                    className="flex flex-col items-center gap-5 p-8 rounded-3xl"
                    style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        backdropFilter: 'blur(20px)',
                        animation: 'macWindowOpen 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards',
                    }}
                >
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                        <MessageCircle size={32} className="text-white" />
                    </div>
                    <div className="text-center">
                        <h2 className="text-xl font-bold text-white mb-1">AshutoshOS Chat</h2>
                        <p className="text-white/40 text-sm">Enter your name to start chatting</p>
                    </div>
                    <input
                        autoFocus
                        value={usernameInput}
                        onChange={e => setUsernameInput(e.target.value)}
                        placeholder="Your display name..."
                        className="w-64 px-4 py-3 rounded-xl text-sm text-white outline-none placeholder-white/30 transition-all focus:ring-2 focus:ring-indigo-500/50"
                        style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
                        maxLength={20}
                    />
                    <button
                        type="submit"
                        disabled={usernameInput.trim().length < 2}
                        className="w-64 py-3 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                        style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
                    >
                        Join Chat
                    </button>
                </form>
            </div>
        );
    }

    /* ─── Main Chat UI ─────────────────────────────────────────────────────────── */
    return (
        <div className="h-full w-full flex overflow-hidden" style={{ background: '#0c0c1a', fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" }}>

            {/* Sidebar */}
            <div className="flex-shrink-0 flex flex-col" style={{ width: 200, background: 'rgba(255,255,255,0.03)', borderRight: '1px solid rgba(255,255,255,0.07)' }}>
                {/* Server header */}
                <div className="p-3 flex items-center gap-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                        <MessageCircle size={15} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-white text-xs font-bold truncate">AshutoshOS</p>
                        <p className="text-white/30 text-[10px]">Chat Server</p>
                    </div>
                </div>

                {/* Connection status */}
                <div className="px-3 py-2 flex items-center gap-1.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {connectionStatus === 'connected' && <Wifi size={11} className="text-emerald-400" />}
                    {connectionStatus === 'connecting' && <Loader2 size={11} className="text-amber-400 animate-spin" />}
                    {connectionStatus === 'demo' && <AlertCircle size={11} className="text-amber-400" />}
                    {connectionStatus === 'disconnected' && <WifiOff size={11} className="text-red-400" />}
                    <span className="text-[10px]" style={{
                        color: connectionStatus === 'connected' ? '#34d399'
                            : connectionStatus === 'demo' ? '#fbbf24'
                                : connectionStatus === 'connecting' ? '#fbbf24'
                                    : '#f87171'
                    }}>
                        {connectionStatus === 'connected' ? 'Connected'
                            : connectionStatus === 'demo' ? 'Demo Mode'
                                : connectionStatus === 'connecting' ? 'Connecting...'
                                    : 'Disconnected'}
                    </span>
                </div>

                {/* Rooms */}
                <div className="flex-1 overflow-y-auto py-2">
                    <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-white/20 mb-1">Channels</p>
                    {rooms.map(room => {
                        const RoomIcon = room.icon;
                        const isActive = activeRoom === room.id;
                        return (
                            <button
                                key={room.id}
                                onClick={() => handleRoomSwitch(room.id)}
                                className="w-full flex items-center gap-2 px-3 py-1.5 text-left transition-colors"
                                style={{
                                    background: isActive ? 'rgba(99,102,241,0.2)' : 'transparent',
                                    color: isActive ? '#a5b4fc' : 'rgba(255,255,255,0.4)',
                                }}
                                onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
                                onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
                            >
                                <RoomIcon size={14} style={{ opacity: 0.6 }} />
                                <span className="text-xs font-medium flex-1">{room.name}</span>
                                {room.unread > 0 && (
                                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: '#6366f1', color: '#fff' }}>
                                        {room.unread}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* User footer */}
                <div className="p-3 flex items-center gap-2" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                    <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0"
                        style={{ background: getAvatarColor(username) }}
                    >
                        {getInitials(username)}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-white text-xs font-semibold truncate">{username}</p>
                        <p className="text-emerald-400 text-[10px]">● Online</p>
                    </div>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Room header */}
                <div className="flex items-center gap-2 px-4 flex-shrink-0" style={{ height: 48, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                    <Hash size={16} className="text-white/30" />
                    <span className="text-white font-bold text-sm">{activeRoom}</span>
                    <span className="text-white/20 text-xs ml-2">
                        {demoMode ? 'Demo chat · auto‑replies enabled' : 'Real‑time STOMP messaging'}
                    </span>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
                    {roomMessages.map((msg, idx) => {
                        const isOwn = msg.sender === username;
                        const showAvatar = idx === 0 || roomMessages[idx - 1].sender !== msg.sender;
                        return (
                            <div key={msg.id} className={`flex items-end gap-2 ${isOwn ? 'flex-row-reverse' : ''}`}>
                                {/* Avatar placeholder */}
                                <div className="flex-shrink-0" style={{ width: 32 }}>
                                    {showAvatar && (
                                        <div
                                            className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                                            style={{ background: getAvatarColor(msg.sender) }}
                                        >
                                            {getInitials(msg.sender)}
                                        </div>
                                    )}
                                </div>

                                <div className={`max-w-[70%] ${isOwn ? 'items-end' : 'items-start'} flex flex-col`}>
                                    {showAvatar && (
                                        <div className={`flex items-center gap-2 mb-0.5 ${isOwn ? 'flex-row-reverse' : ''}`}>
                                            <span className="text-xs font-semibold" style={{ color: getAvatarColor(msg.sender) }}>{msg.sender}</span>
                                            <span className="text-[10px] text-white/20">{formatTime(msg.time)}</span>
                                        </div>
                                    )}
                                    <div
                                        className="px-3 py-2 rounded-2xl text-sm leading-relaxed"
                                        style={{
                                            background: isOwn
                                                ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                                                : 'rgba(255,255,255,0.06)',
                                            color: isOwn ? '#fff' : 'rgba(255,255,255,0.8)',
                                            borderTopRightRadius: isOwn ? 6 : 16,
                                            borderTopLeftRadius: isOwn ? 16 : 6,
                                        }}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="px-4 pb-3 flex-shrink-0">
                    <div
                        className="flex items-center gap-2 rounded-2xl px-4 py-2 transition-all focus-within:ring-2 focus-within:ring-indigo-500/40"
                        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
                    >
                        <Smile size={18} className="text-white/25 flex-shrink-0 cursor-pointer hover:text-white/50 transition-colors" />
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder={`Message #${activeRoom}...`}
                            className="flex-1 bg-transparent text-sm text-white placeholder-white/25 outline-none"
                            maxLength={500}
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim()}
                            className="flex items-center justify-center w-8 h-8 rounded-full transition-all hover:scale-105 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
                            style={{ background: input.trim() ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.1)' }}
                        >
                            <Send size={14} className="text-white" />
                        </button>
                    </div>
                    {demoMode && (
                        <p className="text-center text-[10px] text-white/15 mt-1.5">
                            Demo mode — no broker connected · Auto‑replies enabled
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
