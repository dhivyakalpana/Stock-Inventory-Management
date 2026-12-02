
import { useState, useCallback } from 'react';

function useGeolocation() {
    const [location, setLocation] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const getLocation = useCallback(() => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by this browser.');
            return;
        }

        setLoading(true);
        setError(null);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                });

                setLoading(false);
            },
            (geoError) => {
                setError(geoError.message);
                setLoading(false);
            }
        );
    }, []);

    return {
        location,
        error,
        loading,
        getLocation
    };
}

export default useGeolocation;
