
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import './UserProfile.css';

import {
    UserCircle,
    Settings,
    LogOut,
    ChevronDown
} from 'lucide-react';

import { logout } from '../../redux/authSlice';

function UserProfile() {
    const [isOpen, setIsOpen] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const user = useSelector((state) => state.auth.user);

    const userName = user?.name || user?.username || 'Administrator';
    const userEmail = user?.email || 'admin@stockflow.com';

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login', { replace: true });
    };

    return (
        <div className="user-profile-wrapper">
            <button
                type="button"
                className="user-profile-button"
                onClick={() => setIsOpen((previous) => !previous)}
                aria-expanded={isOpen}
            >
                <UserCircle size={23} />

                <span className="user-profile-name">
          {userName}
        </span>

                <ChevronDown size={15} />
            </button>

            {isOpen && (
                <div className="user-profile-dropdown">
                    <div className="user-profile-info">
                        <strong>{userName}</strong>
                        <small>{userEmail}</small>
                    </div>

                    <button
                        type="button"
                        onClick={() => {
                            setIsOpen(false);
                            navigate('/settings');
                        }}
                    >
                        <Settings size={16} />
                        Settings
                    </button>

                    <button
                        type="button"
                        className="user-profile-logout"
                        onClick={handleLogout}
                    >
                        <LogOut size={16} />
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
}

export default UserProfile;
