
import { useState, useEffect } from 'react';

function getNetworkStatus() {
    return {
        isOnline: navigator.onLine,
        effectiveType:
            navigator.connection?.effectiveType || 'unknown',
        downlink:
            navigator.connection?.downlink || null
    };
}

function useNetworkStatus() {
    const [networkStatus, setNetworkStatus] = useState(
        getNetworkStatus
    );

    useEffect(() => {
        const updateNetworkStatus = () => {
            setNetworkStatus(getNetworkStatus());
        };

        window.addEventListener('online', updateNetworkStatus);
        window.addEventListener('offline', updateNetworkStatus);

        const connection = navigator.connection;

        connection?.addEventListener(
            'change',
            updateNetworkStatus
        );

        return () => {
            window.removeEventListener('online', updateNetworkStatus);
            window.removeEventListener('offline', updateNetworkStatus);

            connection?.removeEventListener(
                'change',
                updateNetworkStatus
            );
        };
    }, []);

    return networkStatus;
}

export default useNetworkStatus;
