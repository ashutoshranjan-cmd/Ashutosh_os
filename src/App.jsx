import { useState } from 'react';
import { Desktop } from './components/Desktop';
import { MobileDesktop } from './components/MobileDesktop';
import { WindowProvider } from './hooks/useWindowManager';
import { useIsMobile } from './hooks/useIsMobile';
import { BootScreen } from './components/BootScreen';
import { LockScreen } from './components/LockScreen';

function App() {
  const isMobile = useIsMobile(768);

  // Boot screen — only once per session
  const [booting, setBooting] = useState(
    () => !sessionStorage.getItem('booted')
  );
  const [isLocked, setIsLocked] = useState(false);
  const [rebooting, setRebooting] = useState(false);

  const handleBootComplete = () => {
    sessionStorage.setItem('booted', '1');
    setBooting(false);
  };

  const handleLock = () => setIsLocked(true);
  const handleUnlock = () => setIsLocked(false);

  const handleReboot = () => {
    setRebooting(true);
    setIsLocked(false);
    // After reboot animation, clear session and show boot screen again
    setTimeout(() => {
      sessionStorage.removeItem('booted');
      setRebooting(false);
      setBooting(true);
    }, 1800);
  };

  return (
    <>
      {/* Reboot overlay */}
      {rebooting && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 999999,
            background: '#000',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexDirection: 'column', gap: 16,
            animation: 'fadeIn 0.3s ease',
          }}
        >
          <style>{`@keyframes fadeIn { from { opacity:0 } to { opacity:1 } } @keyframes spin { to { transform: rotate(360deg) } }`}</style>
          <div style={{ fontSize: 64, filter: 'grayscale(1) brightness(2)', transform: 'rotate(-12deg)' }}>🍍</div>
          <div style={{ width: 28, height: 28, border: '3px solid rgba(255,255,255,0.3)', borderTop: '3px solid white', borderRadius: '50%', animation: 'spin 0.9s linear infinite' }} />
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginTop: 8 }}>Restarting…</p>
        </div>
      )}

      {/* Lock screen (on top of everything) */}
      {isLocked && !rebooting && <LockScreen onUnlock={handleUnlock} />}

      {/* Boot screen */}
      {booting && !rebooting && <BootScreen onComplete={handleBootComplete} />}

      {/* Main OS */}
      <WindowProvider>
        {isMobile
          ? <MobileDesktop />
          : <Desktop onLock={handleLock} onReboot={handleReboot} />
        }
      </WindowProvider>
    </>
  );
}

export default App;
