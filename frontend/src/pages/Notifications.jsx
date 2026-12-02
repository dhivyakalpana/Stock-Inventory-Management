import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Eye, CheckCheck, Trash2 } from 'lucide-react';

import {
    fetchNotifications,
    markNotificationAsRead,
    deleteNotification
} from '../redux/notificationSlice';

import PageHeader from '../components/common/PageHeader';
import DataTable from '../components/common/DataTable';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import ConfirmDialog from '../components/common/ConfirmDialog';
import SearchInput from '../components/common/SearchInput';
import Pagination from '../components/common/Pagination';
import StatusBadge from '../components/common/StatusBadge';

import NotificationDetails from '../components/notifications/NotificationDetails';

import { DEFAULT_PAGE_SIZE } from '../utils/constants';
import { formatDateTime } from '../utils/formatters';

function Notifications() {
    const dispatch = useDispatch();

    const {
        notifications = [],
        loading,
        error
    } = useSelector((state) => state.notifications);

    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedNotification, setSelectedNotification] = useState(null);
    const [notificationToDelete, setNotificationToDelete] = useState(null);

    useEffect(() => {
        dispatch(fetchNotifications());
    }, [dispatch]);

    const filteredNotifications = useMemo(() => {
        const search = searchTerm.toLowerCase().trim();

        return notifications.filter((notification) =>
            [
                notification.title,
                notification.message,
                notification.description,
                notification.type
            ]
                .filter(Boolean)
                .some((value) =>
                    String(value).toLowerCase().includes(search)
                )
        );
    }, [notifications, searchTerm]);

    const totalPages = Math.ceil(
        filteredNotifications.length / DEFAULT_PAGE_SIZE
    );

    const paginatedNotifications = filteredNotifications.slice(
        (currentPage - 1) * DEFAULT_PAGE_SIZE,
        currentPage * DEFAULT_PAGE_SIZE
    );

    const handleMarkAsRead = async (notification) => {
        if (!notification.id || notification.read) return;

        try {
            await dispatch(
                markNotificationAsRead(notification.id)
            ).unwrap();

            dispatch(fetchNotifications());
        } catch (err) {
            console.error('Unable to mark notification as read:', err);
        }
    };

    const handleDelete = async () => {
        if (!notificationToDelete) return;

        try {
            await dispatch(
                deleteNotification(notificationToDelete.id)
            ).unwrap();

            setNotificationToDelete(null);
            setSelectedNotification(null);
            dispatch(fetchNotifications());
        } catch (err) {
            console.error('Unable to delete notification:', err);
        }
    };

    const columns = [
        {
            key: 'title',
            label: 'Title',
            render: (notification) => notification.title || 'Notification'
        },
        {
            key: 'message',
            label: 'Message',
            render: (notification) =>
                notification.message || notification.description || '-'
        },
        {
            key: 'type',
            label: 'Type',
            render: (notification) => notification.type || '-'
        },
        {
            key: 'createdAt',
            label: 'Date',
            render: (notification) =>
                formatDateTime(notification.createdAt)
        },
        {
            key: 'read',
            label: 'Read Status',
            render: (notification) => (
                <StatusBadge
                    status={notification.read ? 'READ' : 'UNREAD'}
                />
            )
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (notification) => (
                <div className="d-flex gap-2">
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-info"
                        title="View notification"
                        onClick={() => setSelectedNotification(notification)}
                    >
                        <Eye size={15} />
                    </button>

                    {!notification.read && (
                        <button
                            type="button"
                            className="btn btn-sm btn-outline-success"
                            title="Mark as read"
                            onClick={() => handleMarkAsRead(notification)}
                        >
                            <CheckCheck size={15} />
                        </button>
                    )}

                    <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        title="Delete notification"
                        onClick={() => setNotificationToDelete(notification)}
                    >
                        <Trash2 size={15} />
                    </button>
                </div>
            )
        }
    ];

    if (loading && notifications.length === 0) {
        return <LoadingSpinner message="Loading notifications..." />;
    }

    return (
        <div className="page-container">
            <PageHeader
                title="Notifications"
                description="View and manage system notifications and alerts."
            />

            {error && (
                <ErrorMessage
                    message={error}
                    onRetry={() => dispatch(fetchNotifications())}
                />
            )}

            <div className="card border-0 shadow-sm p-3 mb-3">
                <div style={{ minWidth: '250px' }}>
                    <SearchInput
                        value={searchTerm}
                        onChange={(value) => {
                            setSearchTerm(value);
                            setCurrentPage(1);
                        }}
                        placeholder="Search notifications..."
                    />
                </div>
            </div>

            <div className="card border-0 shadow-sm p-3">
                {filteredNotifications.length === 0 && !loading ? (
                    <EmptyState
                        title="No notifications found"
                        message={
                            searchTerm
                                ? 'Try changing your search term.'
                                : 'You are all caught up. No notifications available.'
                        }
                    />
                ) : (
                    <>
                        <DataTable
                            columns={columns}
                            data={paginatedNotifications}
                            loading={loading}
                            rowKey="id"
                            emptyMessage="No notifications found."
                        />

                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                        />
                    </>
                )}
            </div>

            <NotificationDetails
                notification={selectedNotification}
                isOpen={Boolean(selectedNotification)}
                onClose={() => setSelectedNotification(null)}
            />

            <ConfirmDialog
                isOpen={Boolean(notificationToDelete)}
                title="Delete Notification"
                message="Are you sure you want to delete this notification?"
                confirmText="Delete"
                cancelText="Cancel"
                danger
                onConfirm={handleDelete}
                onCancel={() => setNotificationToDelete(null)}
            />
        </div>
    );
}

export default Notifications;
