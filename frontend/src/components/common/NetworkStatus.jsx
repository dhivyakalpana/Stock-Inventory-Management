
import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import './NetworkStatus.css';

function NetworkStatus() {
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    if (isOnline) return null;

    return (
        <div className="network-status">
            <WifiOff size={18} />
            <span>
        You are offline. Check your internet connection.
      </span>
        </div>
    );
}

export default NetworkStatus;
