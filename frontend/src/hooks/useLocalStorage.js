
import { useState } from 'react';

function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = localStorage.getItem(key);

            return item !== null
                ? JSON.parse(item)
                : initialValue;
        } catch (error) {
            console.error('Error reading local storage:', error);
            return initialValue;
        }
    });

    const setValue = (value) => {
        try {
            const valueToStore =
                value instanceof Function
                    ? value(storedValue)
                    : value;

            setStoredValue(valueToStore);
            localStorage.setItem(
                key,
                JSON.stringify(valueToStore)
            );
        } catch (error) {
            console.error('Error saving to local storage:', error);
        }
    };

    const removeValue = () => {
        try {
            localStorage.removeItem(key);
            setStoredValue(initialValue);
        } catch (error) {
            console.error('Error removing local storage item:', error);
        }
    };

    return [storedValue, setValue, removeValue];
}

export default useLocalStorage;
