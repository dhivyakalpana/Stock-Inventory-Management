
import { useEffect } from 'react';

function useLockBodyScroll(isLocked = true) {
    useEffect(() => {
        if (!isLocked) {
            return;
        }

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isLocked]);
}

export default useLockBodyScroll;
