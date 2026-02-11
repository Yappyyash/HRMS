import React, { useState, useEffect } from 'react';
import { employeeAPI, attendanceAPI } from '../services/api';

function AttendanceManagement() {
    const [employees, setEmployees] = useState([]);
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [filterDate, setFilterDate] = useState('');
    const [formData, setFormData] = useState({
        employee_id: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Present'
    });

    useEffect(() => {
        fetchData();
    }, [filterDate]);

    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);

            const [employeesRes, attendanceRes] = await Promise.all([
                employeeAPI.getAll(),
                filterDate ? attendanceAPI.getAll(filterDate) : attendanceAPI.getAll()
            ]);

            setEmployees(employeesRes.data);
            setAttendance(attendanceRes.data);
        } catch (err) {
            setError('Failed to load data');
            console.error('Fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        try {
            await attendanceAPI.create({
                ...formData,
                employee_id: parseInt(formData.employee_id)
            });

            setSuccess('Attendance marked successfully!');
            setShowModal(false);
            setFormData({
                employee_id: '',
                date: new Date().toISOString().split('T')[0],
                status: 'Present'
            });
            fetchData();

            setTimeout(() => setSuccess(null), 3000);
        } catch (err) {
            const errorMessage = err.response?.data?.detail || 'Failed to mark attendance';
            setError(errorMessage);
        }
    };

    const viewEmployeeAttendance = async (employeeId) => {
        try {
            const [attendanceRes, statsRes] = await Promise.all([
                attendanceAPI.getByEmployee(employeeId),
                attendanceAPI.getStats(employeeId)
            ]);

            setSelectedEmployee({
                attendance: attendanceRes.data,
                stats: statsRes.data
            });
        } catch (err) {
            setError('Failed to load employee attendance');
            console.error('View error:', err);
        }
    };

    const getEmployeeName = (employeeId) => {
        const employee = employees.find(emp => emp.id === employeeId);
        return employee ? employee.full_name : 'Unknown';
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p style={{ marginTop: '1rem' }}>Loading attendance data...</p>
            </div>
        );
    }

    return (
        <div>
            <div className="card">
                <div className="card-header">
                    <h2 className="card-title">📅 Attendance Management</h2>
                    <button
                        className="btn btn-primary"
                        onClick={() => setShowModal(true)}
                        disabled={employees.length === 0}
                    >
                        ✓ Mark Attendance
                    </button>
                </div>

                {error && (
                    <div className="alert alert-error">
                        <span>⚠️</span>
                        <span>{error}</span>
                    </div>
                )}

                {success && (
                    <div className="alert alert-success">
                        <span>✓</span>
                        <span>{success}</span>
                    </div>
                )}

                {employees.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">👥</div>
                        <h3 className="empty-state-title">No Employees Available</h3>
                        <p className="empty-state-description">
                            Please add employees first before marking attendance.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Filter by Date */}
                        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                            <label className="form-label">Filter by Date</label>
                            <input
                                type="date"
                                className="form-input"
                                value={filterDate}
                                onChange={(e) => setFilterDate(e.target.value)}
                                style={{ maxWidth: '300px' }}
                            />
                            {filterDate && (
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setFilterDate('')}
                                    style={{ marginLeft: 'var(--spacing-md)' }}
                                >
                                    Clear Filter
                                </button>
                            )}
                        </div>

                        {attendance.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-state-icon">📅</div>
                                <h3 className="empty-state-title">No Attendance Records</h3>
                                <p className="empty-state-description">
                                    {filterDate
                                        ? `No attendance records found for ${filterDate}`
                                        : 'Start marking attendance for your employees.'
                                    }
                                </p>
                                {!filterDate && (
                                    <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                                        Mark First Attendance
                                    </button>
                                )}
                            </div>
                        ) : (
                            <div className="table-container">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Employee</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {attendance.map((record) => (
                                            <tr key={record.id}>
                                                <td><strong>{record.date}</strong></td>
                                                <td>{getEmployeeName(record.employee_id)}</td>
                                                <td>
                                                    <span className={`badge ${record.status === 'Present' ? 'badge-success' : 'badge-danger'}`}>
                                                        {record.status === 'Present' ? '✓ Present' : '✗ Absent'}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button
                                                        className="btn btn-secondary"
                                                        onClick={() => viewEmployeeAttendance(record.employee_id)}
                                                        style={{ fontSize: '0.875rem', padding: '0.375rem 0.75rem' }}
                                                    >
                                                        📊 View Details
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Mark Attendance Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3 className="modal-title">Mark Attendance</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}>
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Employee *</label>
                                <select
                                    name="employee_id"
                                    className="form-select"
                                    value={formData.employee_id}
                                    onChange={(e) => setFormData({ ...formData, employee_id: e.target.value })}
                                    required
                                >
                                    <option value="">Select Employee</option>
                                    {employees.map((emp) => (
                                        <option key={emp.id} value={emp.id}>
                                            {emp.employee_id} - {emp.full_name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Date *</label>
                                <input
                                    type="date"
                                    name="date"
                                    className="form-input"
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Status *</label>
                                <select
                                    name="status"
                                    className="form-select"
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    required
                                >
                                    <option value="Present">Present</option>
                                    <option value="Absent">Absent</option>
                                </select>
                            </div>

                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-success">
                                    Mark Attendance
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Employee Attendance Details Modal */}
            {selectedEmployee && (
                <div className="modal-overlay" onClick={() => setSelectedEmployee(null)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '700px' }}>
                        <div className="modal-header">
                            <h3 className="modal-title">📊 Attendance Details</h3>
                            <button className="modal-close" onClick={() => setSelectedEmployee(null)}>
                                ×
                            </button>
                        </div>

                        <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                            <h4 style={{ marginBottom: 'var(--spacing-md)', color: 'var(--text-primary)' }}>
                                {selectedEmployee.stats.employee_name}
                            </h4>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(2, 1fr)',
                                gap: 'var(--spacing-md)',
                                marginBottom: 'var(--spacing-lg)'
                            }}>
                                <div style={{
                                    padding: 'var(--spacing-md)',
                                    background: 'var(--surface)',
                                    borderRadius: 'var(--radius-md)'
                                }}>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Total Days</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                                        {selectedEmployee.stats.total_days}
                                    </div>
                                </div>
                                <div style={{
                                    padding: 'var(--spacing-md)',
                                    background: 'var(--surface)',
                                    borderRadius: 'var(--radius-md)'
                                }}>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Present Days</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--success-600)' }}>
                                        {selectedEmployee.stats.present_days}
                                    </div>
                                </div>
                                <div style={{
                                    padding: 'var(--spacing-md)',
                                    background: 'var(--surface)',
                                    borderRadius: 'var(--radius-md)'
                                }}>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Absent Days</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--error-600)' }}>
                                        {selectedEmployee.stats.absent_days}
                                    </div>
                                </div>
                                <div style={{
                                    padding: 'var(--spacing-md)',
                                    background: 'var(--surface)',
                                    borderRadius: 'var(--radius-md)'
                                }}>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Attendance %</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary-600)' }}>
                                        {selectedEmployee.stats.attendance_percentage}%
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                            <h4 style={{ marginBottom: 'var(--spacing-md)', color: 'var(--text-primary)' }}>
                                Attendance History
                            </h4>
                            <div className="table-container">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {selectedEmployee.attendance.map((record) => (
                                            <tr key={record.id}>
                                                <td>{record.date}</td>
                                                <td>
                                                    <span className={`badge ${record.status === 'Present' ? 'badge-success' : 'badge-danger'}`}>
                                                        {record.status === 'Present' ? '✓ Present' : '✗ Absent'}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="modal-actions">
                            <button
                                className="btn btn-secondary"
                                onClick={() => setSelectedEmployee(null)}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AttendanceManagement;
