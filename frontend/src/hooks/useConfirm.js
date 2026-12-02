
import { useState, useCallback } from 'react';

function useConfirm() {
    const [isOpen, setIsOpen] = useState(false);
    const [config, setConfig] = useState({
        title: 'Are you sure?',
        message: 'Do you want to continue?',
        confirmText: 'Confirm',
        cancelText: 'Cancel',
        danger: false
    });

    const confirm = useCallback((options = {}) => {
        setConfig((previousConfig) => ({
            ...previousConfig,
            ...options
        }));

        setIsOpen(true);

        return new Promise((resolve) => {
            // Store the resolver until the user responds.
            resolverRef.current = resolve;
        });
    }, []);

    const resolverRef = React.useRef(null);

    const handleConfirm = () => {
        setIsOpen(false);
        resolverRef.current?.(true);
        resolverRef.current = null;
    };

    const handleCancel = () => {
        setIsOpen(false);
        resolverRef.current?.(false);
        resolverRef.current = null;
    };

    return {
        isOpen,
        config,
        confirm,
        handleConfirm,
        handleCancel
    };
}

export default useConfirm;
