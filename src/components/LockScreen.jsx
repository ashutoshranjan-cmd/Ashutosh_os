import React, { useState, useEffect, useRef } from 'react';

const CORRECT_PASSWORD = '1234';

/* The same wallpaper gradient as the main desktop for cohesion */
const BG_STYLE = {
    background: 'linear-gradient(160deg, #0d0d2b 0%, #1a0d3d 30%, #0d1a3d 60%, #0a1a0a 100%)',
};

export function LockScreen({ onUnlock }) {
    const [phase, setPhase] = useState('idle'); // 'idle' | 'password'
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);
    const [shake, setShake] = useState(false);
    const [time, setTime] = useState(new Date());
    const inputRef = useRef(null);

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (phase === 'password') {
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [phase]);

    const handleSubmit = (e) => {
        e?.preventDefault();
        if (password === CORRECT_PASSWORD) {
            onUnlock();
        } else {
            setError(true);
            setShake(true);
            setTimeout(() => {
                setShake(false);
                setPassword('');
                setError(false);
            }, 650);
        }
    };

    const formatHour = (d) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const formatDate = (d) => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    return (
        <div
            className="fixed inset-0 z-[99999] overflow-hidden select-none"
            style={BG_STYLE}
            onClick={() => phase === 'idle' && setPhase('password')}
        >
            <style>{`
                @keyframes lockFadeIn   { 0%{opacity:0;transform:translateY(20px)} 100%{opacity:1;transform:translateY(0)} }
                @keyframes lockShake    { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-10px)} 40%{transform:translateX(10px)} 60%{transform:translateX(-7px)} 80%{transform:translateX(7px)} }
                @keyframes lockScaleIn  { 0%{opacity:0;transform:scale(0.85)} 100%{opacity:1;transform:scale(1)} }
                @keyframes lockBlurBg   { 0%{backdrop-filter:blur(0px)} 100%{backdrop-filter:blur(40px)} }

                .lock-idle-content  { animation: lockFadeIn 0.5s cubic-bezier(0.22,1,0.36,1) forwards; }
                .lock-pass-content  { animation: lockScaleIn 0.45s cubic-bezier(0.34,1.56,0.64,1) forwards; }
                .lock-pass-blur     { animation: lockBlurBg 0.4s ease forwards; }

                .lock-input {
                    background: rgba(255,255,255,0.12);
                    border: 1.5px solid rgba(255,255,255,0.2);
                    border-radius: 12px;
                    color: white;
                    font-size: 15px;
                    padding: 11px 16px;
                    outline: none;
                    width: 100%;
                    text-align: center;
                    transition: border-color 0.2s, background 0.2s;
                    letter-spacing: 0.05em;
                }
                .lock-input::placeholder { color: rgba(255,255,255,0.32); font-size: 13px; }
                .lock-input:focus { border-color: rgba(255,255,255,0.55); background: rgba(255,255,255,0.18); }
                .lock-input-error { border-color: #f87171 !important; background: rgba(248,113,113,0.12) !important; }

                .lock-submit-btn {
                    width: 100%;
                    padding: 10px 0;
                    border-radius: 12px;
                    background: rgba(255,255,255,0.18);
                    border: 1.5px solid rgba(255,255,255,0.25);
                    color: white;
                    font-weight: 700;
                    font-size: 14px;
                    cursor: pointer;
                    transition: background 0.2s, transform 0.1s;
                }
                .lock-submit-btn:hover  { background: rgba(255,255,255,0.26); }
                .lock-submit-btn:active { transform: scale(0.96); }

                .cancel-link {
                    color: rgba(255,255,255,0.45);
                    font-size: 13px;
                    cursor: pointer;
                    transition: color 0.2s;
                    background: none;
                    border: none;
                    margin-top: 14px;
                }
                .cancel-link:hover { color: rgba(255,255,255,0.75); }
            `}</style>

            {/* Decorative ambient blobs */}
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
                <div style={{ position: 'absolute', top: '10%', left: '15%', width: 600, height: 600, borderRadius: '50%', background: 'rgba(99,102,241,0.18)', filter: 'blur(100px)' }} />
                <div style={{ position: 'absolute', bottom: '15%', right: '12%', width: 500, height: 500, borderRadius: '50%', background: 'rgba(139,92,246,0.14)', filter: 'blur(100px)' }} />
                <div style={{ position: 'absolute', top: '40%', left: '45%', width: 350, height: 350, borderRadius: '50%', background: 'rgba(59,130,246,0.10)', filter: 'blur(80px)' }} />
            </div>

            {/* ─── IDLE PHASE ─── */}
            {phase === 'idle' && (
                <div className="lock-idle-content absolute inset-0 flex flex-col items-center justify-start pt-16">
                    {/* Big clock + date — top center */}
                    <p style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 300, fontSize: 22, letterSpacing: '0.05em', marginBottom: 6 }}>
                        {formatDate(time)}
                    </p>
                    <p style={{ color: 'white', fontWeight: 100, fontSize: 120, lineHeight: 1, letterSpacing: '-4px' }}>
                        {formatHour(time)}
                    </p>

                    {/* User pill — bottom center */}
                    <div style={{ position: 'absolute', bottom: 60, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                        <div style={{
                            width: 72, height: 72, borderRadius: '50%',
                            background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                            border: '3px solid rgba(255,255,255,0.35)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 36, boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                        }}>🍍</div>
                        <p style={{ color: 'white', fontWeight: 600, fontSize: 15, textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
                            Ashutosh Ranjan
                        </p>
                        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>
                            Touch ID or Enter Password
                        </p>
                    </div>
                </div>
            )}

            {/* ─── PASSWORD PHASE ─── */}
            {phase === 'password' && (
                <div
                    className="lock-pass-blur absolute inset-0 flex flex-col items-center justify-center"
                    style={{ backdropFilter: 'blur(32px)', WebkitBackdropFilter: 'blur(32px)' }}
                    onClick={e => e.stopPropagation()}
                >
                    <div className="lock-pass-content flex flex-col items-center" style={{ width: 320 }}>
                        {/* Avatar */}
                        <div style={{
                            width: 90, height: 90, borderRadius: '50%',
                            background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                            border: '3px solid rgba(255,255,255,0.35)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 44, boxShadow: '0 12px 40px rgba(0,0,0,0.6)',
                            marginBottom: 14,
                        }}>🍍</div>

                        <p style={{ color: 'white', fontWeight: 600, fontSize: 18, marginBottom: 20 }}>
                            Ashutosh Ranjan
                        </p>

                        {/* Password form */}
                        <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
                            <div style={{ animation: shake ? 'lockShake 0.6s ease' : 'none' }}>
                                <input
                                    ref={inputRef}
                                    type="password"
                                    value={password}
                                    onChange={e => { setPassword(e.target.value); setError(false); }}
                                    placeholder="The world's strongest 4-digit password 🔐"
                                    className={`lock-input ${error ? 'lock-input-error' : ''}`}
                                    autoComplete="off"
                                />
                            </div>
                            {error && (
                                <p style={{ color: '#f87171', fontSize: 12, textAlign: 'center', marginTop: -4 }}>
                                    Incorrect password. (Hint: it's legendary)
                                </p>
                            )}
                            <button type="submit" className="lock-submit-btn">
                                Unlock →
                            </button>
                        </form>

                        {/* Cancel */}
                        <button
                            className="cancel-link"
                            onClick={() => { setPhase('idle'); setPassword(''); setError(false); }}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
