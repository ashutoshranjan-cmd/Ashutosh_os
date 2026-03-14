import { createRef } from 'react';
import { useWindowManager } from '../hooks/useWindowManager';
import { Window } from './Window';
import { Taskbar } from './Taskbar';

import { APP_REGISTRY } from '../config/apps';

export function Desktop({ onLock, onReboot }) {
    const { windows } = useWindowManager();

    // Create refs for react-draggable strict mode compatibility
    const windowRefs = windows.reduce((acc, window) => {
        acc[window.id] = createRef();
        return acc;
    }, {});

    return (
        <div className="relative w-full h-full overflow-hidden">
            {/* Background container handled by body CSS, but could be specific here */}

            {/* Top Bar && Dock */}
            <Taskbar apps={APP_REGISTRY} onLock={onLock} onReboot={onReboot} />

            {/* Windows Layer */}
            <div className="absolute inset-0 pt-7 container-bounds">
                {windows.map((window) => (
                    <Window
                        key={window.id}
                        windowData={window}
                        ref={windowRefs[window.id]}
                    />
                ))}
            </div>
        </div>
    );
}
