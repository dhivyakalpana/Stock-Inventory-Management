
import { useState, useMemo } from 'react';

function useSort(data = []) {
    const [sortConfig, setSortConfig] = useState({
        key: null,
        direction: 'asc'
    });

    const sortedData = useMemo(() => {
        if (!sortConfig.key) {
            return data;
        }

        return [...data].sort((a, b) => {
            const valueA = a[sortConfig.key];
            const valueB = b[sortConfig.key];

            if (valueA == null) return 1;
            if (valueB == null) return -1;

            let comparison = 0;

            if (
                typeof valueA === 'number' &&
                typeof valueB === 'number'
            ) {
                comparison = valueA - valueB;
            } else {
                comparison = String(valueA).localeCompare(
                    String(valueB),
                    undefined,
                    {
                        numeric: true,
                        sensitivity: 'base'
                    }
                );
            }

            return sortConfig.direction === 'asc'
                ? comparison
                : -comparison;
        });
    }, [data, sortConfig]);

    const requestSort = (key) => {
        setSortConfig((previous) => ({
            key,
            direction:
                previous.key === key && previous.direction === 'asc'
                    ? 'desc'
                    : 'asc'
        }));
    };

    const clearSort = () => {
        setSortConfig({
            key: null,
            direction: 'asc'
        });
    };

    return {
        sortedData,
        sortConfig,
        requestSort,
        clearSort
    };
}

export default useSort;
