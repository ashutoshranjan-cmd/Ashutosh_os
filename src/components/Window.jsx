import { forwardRef } from 'react';
import { Rnd } from 'react-rnd';
import { useWindowManager } from '../hooks/useWindowManager';
import { X, Minus, Maximize2, Minimize2 } from 'lucide-react';

/* ─── macOS-style keyframe animations injected once ─── */
const ANIMATION_STYLES = `
@keyframes macWindowOpen {
    0%   { opacity: 0; transform: scale(0.82) translateY(12px); }
    60%  { opacity: 1; transform: scale(1.03) translateY(-2px); }
    80%  { transform: scale(0.98) translateY(1px); }
    100% { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes macWindowClose {
    0%   { opacity: 1; transform: scale(1) translateY(0); }
    30%  { opacity: 0.6; transform: scale(1.02) translateY(-2px); }
    100% { opacity: 0; transform: scale(0.78) translateY(16px); }
}
@keyframes macWindowMaximize {
    0%   { opacity: 0.7; }
    100% { opacity: 1; }
}
`;

if (typeof document !== 'undefined' && !document.getElementById('mac-window-animations')) {
    const style = document.createElement('style');
    style.id = 'mac-window-animations';
    style.textContent = ANIMATION_STYLES;
    document.head.appendChild(style);
}

export const Window = forwardRef(({ windowData }, ref) => {
    const {
        id, title, component: Component, zIndex,
        isMinimized, isMaximized, isClosing, width, height, x, y
    } = windowData;

    const {
        focusApp, closeApp, minimizeApp, toggleMaximizeApp, updateWindowPosition, updateWindowSize
    } = useWindowManager();

    if (isMinimized) return null;

    const handleDragStop = (e, data) => {
        updateWindowPosition(id, { x: data.x, y: data.y });
    };

    // Choose animation based on state
    const getAnimation = () => {
        if (isClosing) return 'macWindowClose 0.22s cubic-bezier(0.4, 0, 1, 1) forwards';
        if (isMaximized) return 'macWindowMaximize 0.25s ease forwards';
        return 'macWindowOpen 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards';
    };

    const windowStyle = {
        position: isMaximized ? 'absolute' : 'relative',
        zIndex: isMaximized ? zIndex : undefined,
        width: isMaximized ? '100vw' : '100%',
        height: isMaximized ? 'calc(100vh - 28px)' : '100%',
        top: isMaximized ? '28px' : undefined,
        left: isMaximized ? 0 : undefined,
        display: 'flex',
        flexDirection: 'column',
        isolation: 'isolate',
        // Animate when opening or closing; skip animation for maximize transitions
        animation: getAnimation(),
        transformOrigin: 'center bottom',
        willChange: 'transform, opacity',
    };

    const windowContent = (
        <div
            ref={ref}
            className={`glass-panel border shadow-2xl rounded-xl overflow-hidden`}
            style={{
                ...windowStyle,
                backgroundColor: 'var(--window-bg)',
                borderColor: 'var(--window-border)',
                boxShadow: isClosing
                    ? 'none'
                    : 'var(--shadow-lg)',
                borderRadius: isMaximized ? '0px' : '12px',
            }}
            onClick={() => focusApp(id)}
        >
            {/* Title Bar */}
            <div
                className="handle flex items-center px-4 py-2 select-none z-max"
                style={{
                    backgroundColor: 'var(--window-header)',
                    borderBottom: '1px solid var(--window-border)',
                    cursor: isMaximized ? 'default' : 'grab',
                    minHeight: '40px'
                }}
                onDoubleClick={() => toggleMaximizeApp(id)}
            >
                {/* macOS traffic-light buttons */}
                <div className="flex gap-2 mr-4 relative z-max">
                    <button
                        onClick={(e) => { e.stopPropagation(); closeApp(id); }}
                        className="w-3-5 h-3-5 rounded-full flex items-center justify-center group shadow-sm transition-transform hover-scale-110"
                        style={{ backgroundColor: '#ff5f56', border: '1px solid rgba(0,0,0,0.2)', width: 14, height: 14 }}
                    >
                        <X size={9} className="opacity-0 group-hover:opacity-100 text-black/60" />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); minimizeApp(id); }}
                        className="w-3-5 h-3-5 rounded-full flex items-center justify-center group shadow-sm transition-transform hover-scale-110"
                        style={{ backgroundColor: '#ffbd2e', border: '1px solid rgba(0,0,0,0.2)', width: 14, height: 14 }}
                    >
                        <Minus size={9} className="opacity-0 group-hover:opacity-100 text-black/60" />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); toggleMaximizeApp(id); }}
                        className="w-3-5 h-3-5 rounded-full flex items-center justify-center group shadow-sm transition-transform hover-scale-110"
                        style={{ backgroundColor: '#27c93f', border: '1px solid rgba(0,0,0,0.2)', width: 14, height: 14 }}
                    >
                        {isMaximized ? (
                            <Minimize2 size={9} className="opacity-0 group-hover:opacity-100 text-black/60" />
                        ) : (
                            <Maximize2 size={9} className="opacity-0 group-hover:opacity-100 text-black/60 rotate-45" />
                        )}
                    </button>
                </div>
                <div className="flex-1 text-center text-sm font-semibold opacity-80 pointer-events-none">
                    {title}
                </div>
            </div>

            <div className="flex-1 overflow-hidden relative" style={{ display: 'flex', flexDirection: 'column' }}>
                <Component />
            </div>
        </div>
    );

    if (isMaximized) {
        return windowContent;
    }

    return (
        <Rnd
            size={{ width, height }}
            position={{ x, y }}
            onDragStop={(e, d) => { updateWindowPosition(id, { x: d.x, y: d.y }); }}
            onResizeStop={(e, direction, ref, delta, position) => {
                updateWindowSize(id, {
                    width: parseInt(ref.style.width, 10),
                    height: parseInt(ref.style.height, 10)
                });
                updateWindowPosition(id, position);
            }}
            minWidth={300}
            minHeight={200}
            bounds="parent"
            dragHandleClassName="handle"
            style={{ zIndex, position: 'absolute' }}
            // Block Rnd drag/resize during close animation
            disableDragging={isClosing}
            enableResizing={isClosing ? false : undefined}
        >
            {windowContent}
        </Rnd>
    );
});

Window.displayName = 'Window';
