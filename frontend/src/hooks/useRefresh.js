
import { useState, useCallback } from 'react';

function useRefresh() {
    const [refreshKey, setRefreshKey] = useState(0);

    const refresh = useCallback(() => {
        setRefreshKey((previousKey) => previousKey + 1);
    }, []);

    return {
        refreshKey,
        refresh
    };
}

export default useRefresh;
