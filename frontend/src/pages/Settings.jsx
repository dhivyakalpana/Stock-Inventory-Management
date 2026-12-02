
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import {
    User,
    Bell,
    Shield,
    Save,
    LogOut
} from 'lucide-react';

import { logout } from '../redux/authSlice';
import PageHeader from '../components/common/PageHeader';

import './Settings.css';

const defaultSettings = {
    companyName: 'StockFlow',
    email: '',
    notificationsEnabled: true,
    lowStockAlerts: true,
    orderAlerts: true,
    language: 'English',
    currency: 'INR'
};

function Settings() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [settings, setSettings] = useState(() => {
        try {
            const savedSettings = localStorage.getItem('appSettings');

            return savedSettings
                ? { ...defaultSettings, ...JSON.parse(savedSettings) }
                : defaultSettings;
        } catch {
            return defaultSettings;
        }
    });

    const [saveMessage, setSaveMessage] = useState('');

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setSettings((previous) => ({
            ...previous,
            [name]: type === 'checkbox' ? checked : value
        }));

        setSaveMessage('');
    };

    const handleSave = (event) => {
        event.preventDefault();

        localStorage.setItem(
            'appSettings',
            JSON.stringify(settings)
        );

        setSaveMessage('Settings saved successfully.');
    };

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login', { replace: true });
    };

    return (
        <div className="page-container">

            <PageHeader
                title="Settings"
                description="Manage your application preferences and account settings."
            />

            {saveMessage && (
                <div className="settings-save-message" role="status">
                    {saveMessage}
                </div>
            )}

            <form onSubmit={handleSave}>
                <div className="row g-4">

                    {/* General Settings */}
                    <div className="col-lg-6">
                        <div className="settings-section">

                            <div className="settings-section-header">
                                <div className="settings-section-icon">
                                    <User size={20} />
                                </div>
                                <h5>General Settings</h5>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Company Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="companyName"
                                    value={settings.companyName}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Administrator Email
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    value={settings.email}
                                    onChange={handleChange}
                                    placeholder="Enter administrator email"
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Language
                                </label>

                                <select
                                    className="form-select"
                                    name="language"
                                    value={settings.language}
                                    onChange={handleChange}
                                >
                                    <option value="English">English</option>
                                    <option value="Tamil">Tamil</option>
                                    <option value="Hindi">Hindi</option>
                                </select>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Currency
                                </label>

                                <select
                                    className="form-select"
                                    name="currency"
                                    value={settings.currency}
                                    onChange={handleChange}
                                >
                                    <option value="INR">
                                        Indian Rupee (INR)
                                    </option>

                                    <option value="USD">
                                        US Dollar (USD)
                                    </option>

                                    <option value="EUR">
                                        Euro (EUR)
                                    </option>
                                </select>
                            </div>

                        </div>
                    </div>

                    {/* Notification Settings */}
                    <div className="col-lg-6">
                        <div className="settings-section">

                            <div className="settings-section-header">
                                <div className="settings-section-icon">
                                    <Bell size={20} />
                                </div>
                                <h5>Notification Settings</h5>
                            </div>

                            <div className="form-check form-switch settings-switch">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    name="notificationsEnabled"
                                    checked={settings.notificationsEnabled}
                                    onChange={handleChange}
                                />

                                <label className="form-check-label">
                                    Enable Notifications
                                </label>
                            </div>

                            <div className="form-check form-switch settings-switch">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    name="lowStockAlerts"
                                    checked={settings.lowStockAlerts}
                                    onChange={handleChange}
                                    disabled={!settings.notificationsEnabled}
                                />

                                <label className="form-check-label">
                                    Low Stock Alerts
                                </label>
                            </div>

                            <div className="form-check form-switch settings-switch">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    name="orderAlerts"
                                    checked={settings.orderAlerts}
                                    onChange={handleChange}
                                    disabled={!settings.notificationsEnabled}
                                />

                                <label className="form-check-label">
                                    Order Notifications
                                </label>
                            </div>

                        </div>

                        {/* Account Security */}
                        <div className="settings-section mt-4">

                            <div className="settings-section-header">
                                <div className="settings-section-icon">
                                    <Shield size={20} />
                                </div>
                                <h5>Account Security</h5>
                            </div>

                            <p className="text-muted">
                                Manage your current administrator session.
                            </p>

                            <button
                                type="button"
                                className="btn btn-outline-danger"
                                onClick={handleLogout}
                            >
                                <LogOut size={17} className="me-2" />
                                Logout
                            </button>

                        </div>
                    </div>

                </div>

                {/* Save Button */}
                <div className="mt-4">
                    <button
                        type="submit"
                        className="btn btn-primary settings-save-button"
                    >
                        <Save size={17} />
                        Save Settings
                    </button>
                </div>

            </form>
        </div>
    );
}

export default Settings;
