
import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

function ConfirmDialog({
                           isOpen,
                           title = 'Confirm Action',
                           message = 'Are you sure you want to continue?',
                           confirmText = 'Confirm',
                           cancelText = 'Cancel',
                           onConfirm,
                           onCancel,
                           danger = false
                       }) {
    if (!isOpen) {
        return null;
    }

    return (
        <div className="dialog-overlay">
            <div
                className="confirm-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="confirm-dialog-title"
            >
                <div className="confirm-dialog-header">
                    <div className={`confirm-dialog-icon ${danger ? 'danger' : ''}`}>
                        <AlertTriangle size={25} />
                    </div>

                    <button
                        type="button"
                        className="dialog-close-button"
                        onClick={onCancel}
                        aria-label="Close dialog"
                    >
                        <X size={20} />
                    </button>
                </div>

                <h4 id="confirm-dialog-title">{title}</h4>

                <p>{message}</p>

                <div className="confirm-dialog-actions">
                    <button
                        type="button"
                        className="btn btn-light"
                        onClick={onCancel}
                    >
                        {cancelText}
                    </button>

                    <button
                        type="button"
                        className={`btn ${danger ? 'btn-danger' : 'btn-primary'}`}
                        onClick={onConfirm}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmDialog;
