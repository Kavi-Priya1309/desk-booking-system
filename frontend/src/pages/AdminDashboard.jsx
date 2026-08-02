import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [bookings, setBookings] = useState([]);
  const [desks, setDesks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [newDesk, setNewDesk] = useState({ desk_number: '', description: '', location: '' });
  const [stats, setStats] = useState({ totalBookings: 0, activeBookings: 0, totalDesks: 0, totalEmployees: 0 });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      if (activeTab === 'overview' || activeTab === 'bookings') {
        const bookingsRes = await axios.get('/api/bookings');
        setBookings(bookingsRes.data);
        setStats(prev => ({
          ...prev,
          totalBookings: bookingsRes.data.length,
          activeBookings: bookingsRes.data.filter(b => b.status === 'active').length
        }));
      }
      
      if (activeTab === 'overview' || activeTab === 'desks') {
        const desksRes = await axios.get('/api/desks');
        setDesks(desksRes.data);
        setStats(prev => ({ ...prev, totalDesks: desksRes.data.length }));
      }
      
      if (activeTab === 'overview' || activeTab === 'employees') {
        const employeesRes = await axios.get('/api/employees');
        setEmployees(employeesRes.data);
        setStats(prev => ({ ...prev, totalEmployees: employeesRes.data.length }));
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleAddDesk = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/desks', newDesk);
      setNewDesk({ desk_number: '', description: '', location: '' });
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Error adding desk');
    }
  };

  const handleDeleteDesk = async (id) => {
    if (window.confirm('Are you sure you want to delete this desk?')) {
      try {
        await axios.delete(`/api/desks/${id}`);
        fetchData();
      } catch (error) {
        alert('Error deleting desk');
      }
    }
  };

  return (
    <div>
      <header className="header">
        <div className="navbar">
          <h1>👑 Admin Dashboard</h1>
          <div>
            <span>Welcome, Admin!</span>
            <button onClick={logout} className="btn btn-primary" style={{ marginLeft: '1rem' }}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="tab-container">
          <div className="tab-header">
            <button 
              onClick={() => setActiveTab('overview')} 
              className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
            >
              📊 Overview
            </button>
            <button 
              onClick={() => setActiveTab('bookings')} 
              className={`tab-button ${activeTab === 'bookings' ? 'active' : ''}`}
            >
              📅 Bookings
            </button>
            <button 
              onClick={() => setActiveTab('desks')} 
              className={`tab-button ${activeTab === 'desks' ? 'active' : ''}`}
            >
              🪑 Desks
            </button>
            <button 
              onClick={() => setActiveTab('employees')} 
              className={`tab-button ${activeTab === 'employees' ? 'active' : ''}`}
            >
              👥 Employees
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'overview' && (
              <div>
                <h2>System Overview</h2>
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-number">{stats.totalEmployees}</div>
                    <div className="stat-label">Total Employees</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">{stats.totalDesks}</div>
                    <div className="stat-label">Total Desks</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">{stats.totalBookings}</div>
                    <div className="stat-label">Total Bookings</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">{stats.activeBookings}</div>
                    <div className="stat-label">Active Bookings</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'bookings' && (
              <div>
                <h2>All Bookings</h2>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Desk</th>
                      <th>Employee ID</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map(booking => (
                      <tr key={booking.id}>
                        <td>{booking.Desk?.desk_number}</td>
                        <td>{booking.employee_id}</td>
                        <td>{new Date(booking.booking_date).toLocaleDateString()}</td>
                        <td>
                          <span className={`status-badge ${booking.status === 'active' ? 'status-available' : 'status-booked'}`}>
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'desks' && (
              <div>
                <h2>Manage Desks</h2>
                <form onSubmit={handleAddDesk} className="booking-form">
                  <h3>➕ Add New Desk</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
                    <div>
                      <label>Desk Number</label>
                      <input
                        type="text"
                        placeholder="D-001"
                        value={newDesk.desk_number}
                        onChange={(e) => setNewDesk({ ...newDesk, desk_number: e.target.value })}
                        required
                        style={{ width: '100%' }}
                      />
                    </div>
                    <div>
                      <label>Description</label>
                      <input
                        type="text"
                        placeholder="Desk near window"
                        value={newDesk.description}
                        onChange={(e) => setNewDesk({ ...newDesk, description: e.target.value })}
                        style={{ width: '100%' }}
                      />
                    </div>
                    <div>
                      <label>Location</label>
                      <input
                        type="text"
                        placeholder="Floor 1 - Zone A"
                        value={newDesk.location}
                        onChange={(e) => setNewDesk({ ...newDesk, location: e.target.value })}
                        style={{ width: '100%' }}
                      />
                    </div>
                    <button type="submit" className="btn btn-success">Add Desk</button>
                  </div>
                </form>

                <table className="table">
                  <thead>
                    <tr>
                      <th>Desk Number</th>
                      <th>Description</th>
                      <th>Location</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {desks.map(desk => (
                      <tr key={desk.id}>
                        <td>🪑 {desk.desk_number}</td>
                        <td>{desk.description}</td>
                        <td>📍 {desk.location}</td>
                        <td>
                          <button 
                            onClick={() => handleDeleteDesk(desk.id)}
                            className="btn btn-danger"
                          >
                            🗑️ Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'employees' && (
              <div>
                <h2>Employees</h2>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map(employee => (
                      <tr key={employee.id}>
                        <td>👤 {employee.name}</td>
                        <td>{employee.email}</td>
                        <td>
                          <span className={`status-badge ${employee.role === 'admin' ? 'status-booked' : 'status-available'}`}>
                            {employee.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;