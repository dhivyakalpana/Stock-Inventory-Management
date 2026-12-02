
import React from 'react';
import { Boxes } from 'lucide-react';

function AuthLayout({ children, title, subtitle }) {
    return (
        <div className="auth-layout">
            <div className="auth-brand">
                <div className="auth-brand-icon">
                    <Boxes size={30} />
                </div>

                <h1>StockFlow</h1>
                <p>Inventory Management System</p>
            </div>

            <div className="auth-card">
                <h2>{title}</h2>
                <p className="auth-subtitle">{subtitle}</p>

                {children}
            </div>

            <p className="auth-footer">
                © 2026 StockFlow. All rights reserved.
            </p>
        </div>
    );
}

export default AuthLayout;
