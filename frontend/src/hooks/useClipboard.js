
import { useState, useCallback } from 'react';

function useClipboard() {
    const [copied, setCopied] = useState(false);

    const copyToClipboard = useCallback(async (text) => {
        try {
            await navigator.clipboard.writeText(String(text));
            setCopied(true);

            return true;
        } catch (error) {
            console.error('Unable to copy text:', error);
            setCopied(false);

            return false;
        }
    }, []);

    const resetCopied = useCallback(() => {
        setCopied(false);
    }, []);

    return {
        copied,
        copyToClipboard,
        resetCopied
    };
}

export default useClipboard;
