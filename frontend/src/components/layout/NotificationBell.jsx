
import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Bell } from 'lucide-react';
import './NotificationBell.css';

function NotificationBell() {
    const navigate = useNavigate();

    const notifications = useSelector(
        (state) => state.notifications.notifications || []
    );

    const unreadCount = notifications.filter(
        (notification) => !notification.read
    ).length;

    return (
        <button
            type="button"
            className="notification-bell-button"
            onClick={() => navigate('/notifications')}
            title="View notifications"
            aria-label={`Notifications: ${unreadCount} unread`}
        >
            <Bell size={20} />

            {unreadCount > 0 && (
                <span className="notification-bell-count">
          {unreadCount > 99 ? '99+' : unreadCount}
        </span>
            )}
        </button>
    );
}

export default NotificationBell;
