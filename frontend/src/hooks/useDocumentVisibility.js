
import { useState, useEffect } from 'react';

function useDocumentVisibility() {
    const [isVisible, setIsVisible] = useState(
        () => document.visibilityState === 'visible'
    );

    useEffect(() => {
        const handleVisibilityChange = () => {
            setIsVisible(
                document.visibilityState === 'visible'
            );
        };

        document.addEventListener(
            'visibilitychange',
            handleVisibilityChange
        );

        return () => {
            document.removeEventListener(
                'visibilitychange',
                handleVisibilityChange
            );
        };
    }, []);

    return isVisible;
}

export default useDocumentVisibility;
