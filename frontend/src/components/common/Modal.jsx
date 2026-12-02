
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

function Modal({
                   isOpen,
                   onClose,
                   title,
                   children,
                   size = 'medium'
               }) {
    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    if (!isOpen) {
        return null;
    }

    return (
        <div
            className="modal-backdrop-custom"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div className={`custom-modal modal-${size}`}>
                <div className="custom-modal-header">
                    <h3>{title}</h3>

                    <button
                        type="button"
                        className="modal-close-button"
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="custom-modal-body">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default Modal;
