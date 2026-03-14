import { useState, useEffect } from 'react';

export function BootScreen({ onComplete }) {
    const [progress, setProgress] = useState(0);
    const [fadeOut, setFadeOut] = useState(false);
    const [logoVisible, setLogoVisible] = useState(false);

    useEffect(() => {
        // Fade in logo shortly after mount
        const logoTimer = setTimeout(() => setLogoVisible(true), 200);

        // Simulate a macOS-style progress bar: slow at first, then faster
        const intervals = [
            { target: 15, delay: 100, step: 1 },  // slow start
            { target: 40, delay: 60, step: 1 },  // picks up
            { target: 70, delay: 40, step: 1 },  // normal speed
            { target: 88, delay: 80, step: 1 },  // slows down (loading assets)
            { target: 100, delay: 30, step: 1 },  // final burst
        ];

        let currentProgress = 0;
        let phaseIdx = 0;
        let intervalId;

        const advance = () => {
            if (phaseIdx >= intervals.length) return;
            const phase = intervals[phaseIdx];
            currentProgress += phase.step;
            setProgress(currentProgress);

            if (currentProgress >= phase.target) {
                clearInterval(intervalId);
                phaseIdx++;
                if (phaseIdx < intervals.length) {
                    intervalId = setInterval(advance, intervals[phaseIdx].delay);
                } else {
                    // Boot complete - fade out
                    setTimeout(() => {
                        setFadeOut(true);
                        setTimeout(onComplete, 900);
                    }, 400);
                }
            }
        };

        intervalId = setInterval(advance, intervals[0].delay);

        return () => {
            clearTimeout(logoTimer);
            clearInterval(intervalId);
        };
    }, [onComplete]);

    return (
        <div
            className="fixed inset-0 flex flex-col items-center justify-center z-[99999] bg-black"
            style={{
                opacity: fadeOut ? 0 : 1,
                transition: 'opacity 0.9s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
        >
            {/* Pineapple Logo */}
            <div
                style={{
                    opacity: logoVisible ? 1 : 0,
                    transform: logoVisible ? 'scale(1)' : 'scale(0.85)',
                    transition: 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    fontSize: '96px',
                    lineHeight: 1,
                    filter: 'grayscale(1) contrast(2) brightness(0) invert(1)',
                    transform: (logoVisible ? 'scale(1)' : 'scale(0.85)') + ' rotate(-12deg)',
                    marginBottom: '80px',
                }}
            >
                🍍
            </div>

            {/* Progress Bar */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '60px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '200px',
                    opacity: logoVisible ? 1 : 0,
                    transition: 'opacity 0.5s ease 0.4s',
                }}
            >
                {/* Track */}
                <div style={{
                    width: '100%',
                    height: '4px',
                    background: 'rgba(255,255,255,0.15)',
                    borderRadius: '99px',
                    overflow: 'hidden',
                }}>
                    {/* Fill */}
                    <div style={{
                        height: '100%',
                        width: `${progress}%`,
                        background: 'white',
                        borderRadius: '99px',
                        transition: 'width 0.12s linear',
                        boxShadow: '0 0 8px rgba(255,255,255,0.6)',
                    }} />
                </div>
            </div>
        </div>
    );
}
