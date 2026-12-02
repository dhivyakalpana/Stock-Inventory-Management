
import { useEffect, useRef } from 'react';

function useEventListener(
    eventName,
    handler,
    element = window,
    options = {}
) {
    const savedHandler = useRef(handler);

    useEffect(() => {
        savedHandler.current = handler;
    }, [handler]);

    useEffect(() => {
        const targetElement = element?.current || element;

        if (!targetElement?.addEventListener) {
            return;
        }

        const eventListener = (event) => {
            savedHandler.current(event);
        };

        targetElement.addEventListener(
            eventName,
            eventListener,
            options
        );

        return () => {
            targetElement.removeEventListener(
                eventName,
                eventListener,
                options
            );
        };
    }, [eventName, element, options]);
}

export default useEventListener;
