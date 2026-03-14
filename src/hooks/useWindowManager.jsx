import { createContext, useContext, useState, useCallback } from 'react';

const WindowContext = createContext(null);

export function WindowProvider({ children }) {
  const [windows, setWindows] = useState([]);
  const [activeWindow, setActiveWindow] = useState(null);
  const [zIndexCounter, setZIndexCounter] = useState(10);

  const openApp = useCallback((appId, appConfig) => {
    setZIndexCounter((prev) => prev + 1);

    setWindows((prev) => {
      const existing = prev.find(w => w.id === appId);
      if (existing) {
        setActiveWindow(appId);
        return prev.map(w =>
          w.id === appId
            ? { ...w, zIndex: zIndexCounter + 1, isMinimized: false, isClosing: false }
            : w
        );
      }

      const newWindow = {
        id: appId,
        title: appConfig.title,
        icon: appConfig.icon,
        component: appConfig.component,
        zIndex: zIndexCounter + 1,
        isMinimized: false,
        isMaximized: false,
        isClosing: false,
        width: appConfig.width || 600,
        height: appConfig.height || 400,
        x: appConfig.x || Math.random() * 100 + 50,
        y: appConfig.y || Math.random() * 100 + 50,
      };

      setActiveWindow(appId);
      return [...prev, newWindow];
    });
  }, [zIndexCounter]);

  const closeApp = useCallback((appId) => {
    // Mark as closing to trigger exit animation
    setWindows((prev) =>
      prev.map(w => w.id === appId ? { ...w, isClosing: true } : w)
    );
    if (activeWindow === appId) setActiveWindow(null);

    // Remove from state after animation ends (220ms matches CSS duration)
    setTimeout(() => {
      setWindows((prev) => prev.filter(w => w.id !== appId));
    }, 220);
  }, [activeWindow]);

  const focusApp = useCallback((appId) => {
    setZIndexCounter((prev) => prev + 1);
    setWindows((prev) =>
      prev.map(w =>
        w.id === appId
          ? { ...w, zIndex: zIndexCounter + 1, isMinimized: false }
          : w
      )
    );
    setActiveWindow(appId);
  }, [zIndexCounter]);

  const minimizeApp = useCallback((appId) => {
    // Animate out first, then minimize
    setWindows((prev) =>
      prev.map(w => w.id === appId ? { ...w, isClosing: true } : w)
    );
    setTimeout(() => {
      setWindows((prev) =>
        prev.map(w => w.id === appId ? { ...w, isMinimized: true, isClosing: false } : w)
      );
    }, 220);
    if (activeWindow === appId) setActiveWindow(null);
  }, [activeWindow]);

  const toggleMaximizeConfig = useCallback((appId) => {
    setWindows((prev) =>
      prev.map(w => w.id === appId ? { ...w, isMaximized: !w.isMaximized } : w)
    );
  }, []);

  const updateWindowPosition = useCallback((appId, position) => {
    setWindows((prev) =>
      prev.map(w => w.id === appId ? { ...w, x: position.x, y: position.y } : w)
    );
  }, []);

  const updateWindowSize = useCallback((appId, size) => {
    setWindows((prev) =>
      prev.map(w => w.id === appId ? { ...w, width: size.width, height: size.height } : w)
    );
  }, []);

  return (
    <WindowContext.Provider value={{
      windows,
      activeWindow,
      openApp,
      closeApp,
      focusApp,
      minimizeApp,
      toggleMaximizeApp: toggleMaximizeConfig,
      updateWindowPosition,
      updateWindowSize
    }}>
      {children}
    </WindowContext.Provider>
  );
}

export function useWindowManager() {
  const context = useContext(WindowContext);
  if (!context) {
    throw new Error('useWindowManager must be used within a WindowProvider');
  }
  return context;
}
