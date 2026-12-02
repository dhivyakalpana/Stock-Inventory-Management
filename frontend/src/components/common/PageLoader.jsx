
import React from 'react';
import { Package } from 'lucide-react';
import './PageLoader.css';

function PageLoader({ message = 'Loading StockFlow...' }) {
    return (
        <div className="page-loader">
            <div className="page-loader-content">
                <div className="page-loader-logo">
                    <Package size={34} />
                </div>

                <h3>StockFlow</h3>

                <div className="page-loader-spinner" />

                <p>{message}</p>
            </div>
        </div>
    );
}

export default PageLoader;
