
import { useEffect } from 'react';

function useKeyboardShortcut(key, callback, options = {}) {
    const {
        ctrlKey = false,
        shiftKey = false,
        altKey = false
    } = options;

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (
                event.key.toLowerCase() === key.toLowerCase() &&
                event.ctrlKey === ctrlKey &&
                event.shiftKey === shiftKey &&
                event.altKey === altKey
            ) {
                event.preventDefault();
                callback(event);
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [key, callback, ctrlKey, shiftKey, altKey]);
}

export default useKeyboardShortcut;
