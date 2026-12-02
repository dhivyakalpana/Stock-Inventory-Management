
import { useEffect, useRef } from 'react';

function useInterval(callback, delay) {
    const savedCallback = useRef(callback);

    useEffect(() => {
        savedCallback.current = callback;
    }, [callback]);

    useEffect(() => {
        if (delay === null || delay === undefined) {
            return;
        }

        const intervalId = setInterval(() => {
            savedCallback.current();
        }, delay);

        return () => {
            clearInterval(intervalId);
        };
    }, [delay]);
}

export default useInterval;
