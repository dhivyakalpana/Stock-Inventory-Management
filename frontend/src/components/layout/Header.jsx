
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search } from 'lucide-react';

import NotificationBell from './NotificationBell';
import UserProfile from './UserProfile';
import ThemeToggle from './ThemeToggle';

function Header({ setIsOpen }) {
    const navigate = useNavigate();

    const handleSearch = (event) => {
        event.preventDefault();

        const searchValue = event.target.elements.search.value.trim();

        if (searchValue) {
            navigate(`/products?search=${encodeURIComponent(searchValue)}`);
        }
    };

    return (
        <header className="app-header">
            <div className="header-left">
                <button
                    type="button"
                    className="mobile-menu-button"
                    onClick={() => setIsOpen(true)}
                    aria-label="Open navigation menu"
                >
                    <Menu size={22} />
                </button>

                <form className="header-search" onSubmit={handleSearch}>
                    <Search size={18} />

                    <input
                        type="search"
                        name="search"
                        placeholder="Search products..."
                        aria-label="Search products"
                    />
                </form>
            </div>

            <div className="header-right">
                <ThemeToggle />
                <NotificationBell />
                <UserProfile />
            </div>
        </header>
    );
}

export default Header;
