
import { useState, useCallback } from 'react';

function useMultiSelect(initialSelected = []) {
    const [selectedItems, setSelectedItems] = useState(initialSelected);

    const toggleItem = useCallback((id) => {
        setSelectedItems((previous) =>
            previous.includes(id)
                ? previous.filter((item) => item !== id)
                : [...previous, id]
        );
    }, []);

    const selectAll = useCallback((items) => {
        setSelectedItems(items);
    }, []);

    const clearSelection = useCallback(() => {
        setSelectedItems([]);
    }, []);

    const isSelected = useCallback((id) => {
        return selectedItems.includes(id);
    }, [selectedItems]);

    return {
        selectedItems,
        toggleItem,
        selectAll,
        clearSelection,
        isSelected,
        selectedCount: selectedItems.length
    };
}

export default useMultiSelect;
