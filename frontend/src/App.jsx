import React, { useState } from 'react';
import './index.css';
import Dashboard from './components/Dashboard';
import EmployeeManagement from './components/EmployeeManagement';
import AttendanceManagement from './components/AttendanceManagement';

function App() {
    const [activeTab, setActiveTab] = useState('dashboard');

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return <Dashboard />;
            case 'employees':
                return <EmployeeManagement />;
            case 'attendance':
                return <AttendanceManagement />;
            default:
                return <Dashboard />;
        }
    };

    return (
        <div className="app">
            <header className="header">
                <div className="header-content">
                    <div>
                        <h1>🏢 HRMS Lite</h1>
                        <p className="header-subtitle">Human Resource Management System</p>
                    </div>
                    <nav className="nav">
                        <button
                            className={`nav-button ${activeTab === 'dashboard' ? 'active' : ''}`}
                            onClick={() => setActiveTab('dashboard')}
                        >
                            📊 Dashboard
                        </button>
                        <button
                            className={`nav-button ${activeTab === 'employees' ? 'active' : ''}`}
                            onClick={() => setActiveTab('employees')}
                        >
                            👥 Employees
                        </button>
                        <button
                            className={`nav-button ${activeTab === 'attendance' ? 'active' : ''}`}
                            onClick={() => setActiveTab('attendance')}
                        >
                            📅 Attendance
                        </button>
                    </nav>
                </div>
            </header>

            <main className="main-content">
                {renderContent()}
            </main>

            <footer style={{
                textAlign: 'center',
                padding: 'var(--spacing-xl)',
                color: 'var(--text-secondary)',
                fontSize: '0.875rem'
            }}>
                <p>© 2026 HRMS Lite. Built with React & FastAPI.</p>
            </footer>
        </div>
    );
}

export default App;
