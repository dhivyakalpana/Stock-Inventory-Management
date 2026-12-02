
import React from 'react';
import { LoaderCircle } from 'lucide-react';

function LoadingSpinner({ message = 'Loading...' }) {
    return (
        <div className="loading-container">
            <LoaderCircle
                className="loading-spinner-icon"
                size={32}
            />

            <p>{message}</p>
        </div>
    );
}

export default LoadingSpinner;
