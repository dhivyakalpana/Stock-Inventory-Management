
import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

function ErrorMessage({
                          message = 'Something went wrong. Please try again.',
                          onRetry
                      }) {
    return (
        <div className="error-message" role="alert">
            <div className="error-message-content">
                <AlertCircle size={20} />

                <span>{message}</span>
            </div>

            {onRetry && (
                <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={onRetry}
                >
                    <RefreshCw size={14} />
                    Retry
                </button>
            )}
        </div>
    );
}

export default ErrorMessage;
