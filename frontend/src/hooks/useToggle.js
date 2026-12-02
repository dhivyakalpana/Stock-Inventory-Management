
import { useState, useCallback } from 'react';

function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue);

    const toggle = useCallback(() => {
        setValue((previousValue) => !previousValue);
    }, []);

    const open = useCallback(() => {
        setValue(true);
    }, []);

    const close = useCallback(() => {
        setValue(false);
    }, []);

    return {
        value,
        toggle,
        open,
        close,
        setValue
    };
}

export default useToggle;
