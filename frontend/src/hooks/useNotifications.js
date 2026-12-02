
import { useState, useCallback } from 'react';

function useNotifications() {
    const [notifications, setNotifications] = useState([]);

    const addNotification = useCallback((message, type = 'info') => {
        const id = Date.now() + Math.random();

        const notification = {
            id,
            message,
            type,
            createdAt: new Date().toISOString()
        };

        setNotifications((previous) => [
            ...previous,
            notification
        ]);

        return id;
    }, []);

    const removeNotification = useCallback((id) => {
        setNotifications((previous) =>
            previous.filter((notification) => notification.id !== id)
        );
    }, []);

    const clearNotifications = useCallback(() => {
        setNotifications([]);
    }, []);

    const success = (message) => addNotification(message, 'success');
    const error = (message) => addNotification(message, 'error');
    const warning = (message) => addNotification(message, 'warning');
    const info = (message) => addNotification(message, 'info');

    return {
        notifications,
        addNotification,
        removeNotification,
        clearNotifications,
        success,
        error,
        warning,
        info
    };
}

export default useNotifications;
