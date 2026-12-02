
import React from 'react';
import { NavLink } from 'react-router-dom';

import {
    LayoutDashboard,
    Package,
    Boxes,
    ArrowLeftRight,
    Truck,
    ShoppingCart,
    Warehouse,
    ClipboardList,
    BarChart3,
    Bell,
    Settings,
    X
} from 'lucide-react';

const navigationItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Products', path: '/products', icon: Package },
    { label: 'Inventory', path: '/inventory', icon: Boxes },
    { label: 'Stock Movements', path: '/stock-movements', icon: ArrowLeftRight },
    { label: 'Suppliers', path: '/suppliers', icon: Truck },
    { label: 'Orders', path: '/orders', icon: ShoppingCart },
    { label: 'Warehouses', path: '/warehouses', icon: Warehouse },
    { label: 'Procurement', path: '/procurement', icon: ClipboardList },
    { label: 'Reports', path: '/reports', icon: BarChart3 },
    { label: 'Notifications', path: '/notifications', icon: Bell }
];

function Sidebar({ isOpen, setIsOpen }) {
    return (
        <>
            {isOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <aside className={`app-sidebar ${isOpen ? 'sidebar-open' : ''}`}>
                <div className="sidebar-brand">
                    <div className="brand-icon">
                        <Boxes size={25} />
                    </div>

                    <div className="brand-details">
                        <h2>StockFlow</h2>
                        <span>Inventory Management</span>
                    </div>

                    <button
                        type="button"
                        className="sidebar-close-button"
                        onClick={() => setIsOpen(false)}
                        aria-label="Close navigation"
                    >
                        <X size={20} />
                    </button>
                </div>

                <nav className="sidebar-navigation">
                    <p className="sidebar-section-title">MAIN MENU</p>

                    {navigationItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/'}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? 'active' : ''}`
                                }
                                onClick={() => setIsOpen(false)}
                            >
                                <Icon size={19} />
                                <span>{item.label}</span>
                            </NavLink>
                        );
                    })}

                    <p className="sidebar-section-title sidebar-settings-title">
                        PREFERENCES
                    </p>

                    <NavLink
                        to="/settings"
                        className={({ isActive }) =>
                            `sidebar-link ${isActive ? 'active' : ''}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        <Settings size={19} />
                        <span>Settings</span>
                    </NavLink>
                </nav>

                <div className="sidebar-footer">
                    <p>StockFlow Inventory System</p>
                    <span>Version 1.0.0</span>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
