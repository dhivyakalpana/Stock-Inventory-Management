
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Home } from 'lucide-react';
import './NotFound.css';

function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="not-found-page">
            <div className="not-found-content">
                <div className="not-found-icon">
                    <AlertTriangle size={48} />
                </div>

                <h1>404</h1>

                <h2>Page Not Found</h2>

                <p>
                    Sorry, the page you are looking for does not exist
                    or may have been moved.
                </p>

                <div className="not-found-actions">
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => navigate('/')}
                    >
                        <Home size={17} />
                        Go to Dashboard
                    </button>

                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => navigate(-1)}
                    >
                        <ArrowLeft size={17} />
                        Go Back
                    </button>
                </div>
            </div>
        </div>
    );
}

export default NotFound;
