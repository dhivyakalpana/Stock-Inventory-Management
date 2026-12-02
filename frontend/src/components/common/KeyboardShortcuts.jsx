
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function KeyboardShortcuts() {
    const navigate = useNavigate();

    useEffect(() => {
        const handleKeyDown = (event) => {
            const target = event.target;

            if (
                target instanceof HTMLElement &&
                (target.isContentEditable ||
                    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
            ) {
                return;
            }

            if (event.altKey && event.key === '1') {
                navigate('/');
            }

            if (event.altKey && event.key === '2') {
                navigate('/products');
            }

            if (event.altKey && event.key === '3') {
                navigate('/inventory');
            }

            if (event.altKey && event.key === '4') {
                navigate('/orders');
            }

            if (event.altKey && event.key === '5') {
                navigate('/suppliers');
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [navigate]);

    return null;
}

export default KeyboardShortcuts;
