import React, { useState, useEffect } from 'react';
import { dashboardAPI } from '../services/api';

function Dashboard() {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await dashboardAPI.getSummary();
            setSummary(response.data);
        } catch (err) {
            setError('Failed to load dashboard data');
            console.error('Dashboard error:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p style={{ marginTop: '1rem' }}>Loading dashboard...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-error">
                <span>⚠️</span>
                <span>{error}</span>
            </div>
        );
    }

    return (
        <div>
            <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem', color: 'var(--text-primary)' }}>
                📊 Dashboard
            </h2>

            <div className="stats-grid">
                <div className="stat-card" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)' }}>
                    <div className="stat-label">Total Employees</div>
                    <div className="stat-value">{summary?.total_employees || 0}</div>
                </div>

                <div className="stat-card" style={{ background: 'linear-gradient(135deg, #a855f7 0%, #9333ea 100%)' }}>
                    <div className="stat-label">Attendance Records</div>
                    <div className="stat-value">{summary?.total_attendance_records || 0}</div>
                </div>

                <div className="stat-card" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
                    <div className="stat-label">Present Today</div>
                    <div className="stat-value">{summary?.today_present || 0}</div>
                </div>

                <div className="stat-card" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}>
                    <div className="stat-label">Absent Today</div>
                    <div className="stat-value">{summary?.today_absent || 0}</div>
                </div>
            </div>

            <div className="card">
                <div className="card-header">
                    <h3 className="card-title">📈 Quick Overview</h3>
                </div>
                <div style={{ lineHeight: '2', color: 'var(--text-secondary)' }}>
                    <p>
                        <strong style={{ color: 'var(--text-primary)' }}>System Status:</strong> All systems operational
                    </p>
                    <p>
                        <strong style={{ color: 'var(--text-primary)' }}>Last Updated:</strong> {new Date().toLocaleString()}
                    </p>
                    <p>
                        <strong style={{ color: 'var(--text-primary)' }}>Active Features:</strong> Employee Management, Attendance Tracking
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
