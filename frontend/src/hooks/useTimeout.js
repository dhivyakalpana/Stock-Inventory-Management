
import { useEffect, useRef } from 'react';

function useTimeout(callback, delay) {
    const savedCallback = useRef(callback);

    useEffect(() => {
        savedCallback.current = callback;
    }, [callback]);

    useEffect(() => {
        if (delay === null || delay === undefined) {
            return;
        }

        const timeoutId = setTimeout(() => {
            savedCallback.current();
        }, delay);

        return () => {
            clearTimeout(timeoutId);
        };
    }, [delay]);
}

export default useTimeout;
