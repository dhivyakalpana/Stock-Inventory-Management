
import { useEffect, useRef } from 'react';

function usePrevious(value) {
    const previousValue = useRef();

    useEffect(() => {
        previousValue.current = value;
    }, [value]);

    return previousValue.current;
}

export default usePrevious;
