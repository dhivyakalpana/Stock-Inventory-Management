
import { useState, useEffect } from 'react';

function useKeyPress(targetKey) {
    const [isPressed, setIsPressed] = useState(false);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key.toLowerCase() === targetKey.toLowerCase()) {
                setIsPressed(true);
            }
        };

        const handleKeyUp = (event) => {
            if (event.key.toLowerCase() === targetKey.toLowerCase()) {
                setIsPressed(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, [targetKey]);

    return isPressed;
}

export default useKeyPress;
