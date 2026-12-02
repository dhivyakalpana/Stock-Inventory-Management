
import { useState, useEffect } from 'react';

function useOnScreen(ref, options = {}) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            options
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [ref, options]);

    return isVisible;
}

export default useOnScreen;
