
import React from 'react';
import './AppFooter.css';

function AppFooter() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="app-footer">
            <div className="app-footer-left">
                © {currentYear} StockFlow. All rights reserved.
            </div>

            <div className="app-footer-right">
                Stock Inventory Management System
            </div>
        </footer>
    );
}

export default AppFooter;
