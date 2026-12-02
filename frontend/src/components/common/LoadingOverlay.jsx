
import React from 'react';
import { LoaderCircle } from 'lucide-react';
import './LoadingOverlay.css';

function LoadingOverlay({
                            isLoading = false,
                            message = 'Please wait...'
                        }) {
    if (!isLoading) {
        return null;
    }

    return (
        <div className="loading-overlay">
            <div className="loading-overlay-content">
                <LoaderCircle
                    size={42}
                    className="loading-overlay-spinner"
                />

                <p>{message}</p>
            </div>
        </div>
    );
}

export default LoadingOverlay;
