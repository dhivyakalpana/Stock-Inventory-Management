
import { useState, useCallback } from 'react';

function useTableSelection(data = [], idField = 'id') {
    const [selectedIds, setSelectedIds] = useState([]);

    const toggleRow = useCallback((id) => {
        setSelectedIds((previous) =>
            previous.includes(id)
                ? previous.filter((selectedId) => selectedId !== id)
                : [...previous, id]
        );
    }, []);

    const selectAll = useCallback(() => {
        setSelectedIds(
            data.map((item) => item[idField])
        );
    }, [data, idField]);

    const clearSelection = useCallback(() => {
        setSelectedIds([]);
    }, []);

    const isSelected = useCallback((id) => {
        return selectedIds.includes(id);
    }, [selectedIds]);

    const isAllSelected =
        data.length > 0 &&
        data.every((item) => selectedIds.includes(item[idField]));

    return {
        selectedIds,
        toggleRow,
        selectAll,
        clearSelection,
        isSelected,
        isAllSelected,
        selectedCount: selectedIds.length
    };
}

export default useTableSelection;
