import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [desks, setDesks] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, available: 0, booked: 0 });
  const [editingBooking, setEditingBooking] = useState(null);
  const [userBookings, setUserBookings] = useState([]);

  useEffect(() => {
    fetchDesks();
    fetchUserBookings();
  }, [selectedDate]);

  const fetchDesks = async () => {
    try {
      const response = await axios.get(`/api/desks?date=${selectedDate}`);
      setDesks(response.data);
      
      const total = response.data.length;
      const available = response.data.filter(desk => desk.isAvailable).length;
      const booked = total - available;
      
      setStats({ total, available, booked });
    } catch (error) {
      console.error('Error fetching desks:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserBookings = async () => {
    try {
      const response = await axios.get('/api/bookings/my-bookings');
      setUserBookings(response.data);
    } catch (error) {
      console.error('Error fetching user bookings:', error);
    }
  };

  const handleBookDesk = async (deskId) => {
    try {
      // Check if user already has a booking for this date
      const todaysBooking = userBookings.find(booking => 
        booking.booking_date === selectedDate && booking.status === 'active'
      );
      
      if (todaysBooking) {
        alert('❌ You already have a booking for today. Please cancel it first.');
        return;
      }

      await axios.post('/api/bookings', {
        desk_id: deskId,
        booking_date: selectedDate
      });
      
      alert('🎉 Desk booked successfully!');
      fetchDesks();
      fetchUserBookings();
    } catch (error) {
      alert(error.response?.data?.message || '❌ Error booking desk');
    }
  };

  const handleUpdateBooking = async (bookingId, newDate) => {
    try {
      await axios.put(`/api/bookings/${bookingId}`, {
        booking_date: newDate
      });
      alert('✅ Booking updated successfully!');
      setEditingBooking(null);
      fetchDesks();
      fetchUserBookings();
    } catch (error) {
      alert(error.response?.data?.message || '❌ Error updating booking');
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await axios.delete(`/api/bookings/${bookingId}`);
        alert('✅ Booking cancelled successfully!');
        fetchDesks();
        fetchUserBookings();
      } catch (error) {
        alert('❌ Error cancelling booking');
      }
    }
  };

  if (loading) {
    return (
      <div className="login-container">
        <div style={{ textAlign: 'center', color: '#96A78D', fontSize: '1.2rem' }}>
          <div className="loading-spinner" style={{ margin: '0 auto 1rem', width: '2rem', height: '2rem' }}></div>
          Loading available desks...
        </div>
      </div>
    );
  }

  const todaysBooking = userBookings.find(booking => 
    booking.booking_date === selectedDate && booking.status === 'active'
  );

  return (
    <div>
      <header className="header">
        <div className="navbar">
          <h1>🪑 DeskFlow</h1>
          <div className="nav-links">
            <span>Welcome, {user?.name}!</span>
            <Link to="/my-bookings" className="btn btn-secondary">📋 My Bookings</Link>
            <button onClick={logout} className="btn btn-primary">
              🚪 Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="dashboard-header">
          <div>
            <h2>Available Desks</h2>
            <p style={{ color: '#96A78D', marginTop: '0.5rem' }}>
              {todaysBooking ? `You have booked: ${todaysBooking.Desk?.desk_number}` : 'Book your perfect workspace for the day'}
            </p>
          </div>
          <div className="date-picker">
            <label style={{ fontWeight: '600', color: '#2c3e50' }}>📅 Select Date: </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              style={{ 
                border: '2px solid #D9E9CF', 
                borderRadius: '8px', 
                padding: '0.75rem',
                background: '#F8F9FA',
                fontFamily: 'inherit'
              }}
            />
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{stats.total}</div>
            <div className="stat-label">Total Desks</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ color: '#27ae60' }}>{stats.available}</div>
            <div className="stat-label">Available</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ color: '#e74c3c' }}>{stats.booked}</div>
            <div className="stat-label">Booked</div>
          </div>
        </div>

        {/* Only show booking message when NOT editing */}
        {todaysBooking && !editingBooking && (
          <div className="success-message" style={{ marginBottom: '2rem' }}>
            <span>✅</span>
            You have booked <strong>{todaysBooking.Desk?.desk_number}</strong> for {new Date(selectedDate).toLocaleDateString()}.
          </div>
        )}

        {editingBooking && (
          <div className="booking-form">
            <h3>✏️ Update Booking</h3>
            <p>Current desk: <strong>{editingBooking.Desk?.desk_number}</strong></p>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                  Select New Date:
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  style={{ 
                    width: '100%',
                    border: '2px solid #D9E9CF', 
                    borderRadius: '8px', 
                    padding: '0.75rem',
                    background: '#F8F9FA',
                  }}
                />
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  onClick={() => handleUpdateBooking(editingBooking.id, selectedDate)}
                  className="btn btn-success"
                >
                  ✅ Update
                </button>
                <button 
                  onClick={() => setEditingBooking(null)}
                  className="btn btn-outline"
                >
                  ❌ Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="desk-grid">
          {desks.map(desk => {
            const isUsersBooking = todaysBooking && todaysBooking.desk_id === desk.id;
            const isBookedBySomeoneElse = !desk.isAvailable && !isUsersBooking;
            
            return (
              <div key={desk.id} className={`desk-card ${desk.isAvailable ? 'desk-available' : 'desk-booked'}`}>
                <h3>🪑 {desk.desk_number}</h3>
                <p><strong>📍 Location:</strong> {desk.location}</p>
                <p><strong>📝 Description:</strong> {desk.description}</p>
                
                <div className={`status-badge ${isUsersBooking ? 'status-available' : desk.isAvailable ? 'status-available' : 'status-booked'}`}>
                  {isUsersBooking ? '✅ Your Booking' : desk.isAvailable ? '✅ Available' : '❌ Booked'}
                </div>

                {/* Show buttons based on desk status */}
                {isUsersBooking ? (
                  // User's booked desk - show change/cancel only here
                  <div style={{ marginTop: '1rem' }}>
                    <button 
                      onClick={() => setEditingBooking(todaysBooking)}
                      className="btn btn-success"
                      style={{ width: '100%', marginBottom: '0.5rem' }}
                    >
                      ✏️ Change Date
                    </button>
                    <button 
                      onClick={() => handleCancelBooking(todaysBooking.id)}
                      className="btn btn-danger"
                      style={{ width: '100%' }}
                    >
                      ❌ Cancel
                    </button>
                  </div>
                ) : desk.isAvailable && !todaysBooking ? (
                  // Available desk, no user booking - show book button
                  <button 
                    onClick={() => handleBookDesk(desk.id)}
                    className="btn btn-success"
                    style={{ marginTop: '1rem', width: '100%' }}
                  >
                    📅 Book This Desk
                  </button>
                ) : desk.isAvailable && todaysBooking ? (
                  // Available desk but user has another booking - show disabled
                  <button 
                    className="btn btn-outline"
                    style={{ marginTop: '1rem', width: '100%' }}
                    disabled
                  >
                    ⚠️ Already Booked Today
                  </button>
                ) : isBookedBySomeoneElse ? (
                  // Booked by someone else
                  <button 
                    className="btn btn-outline"
                    style={{ marginTop: '1rem', width: '100%' }}
                    disabled
                  >
                    ❌ Booked by Someone Else
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>

        {desks.length === 0 && (
          <div className="welcome-message">
            <h3>No desks available</h3>
            <p>Please check back later or contact administrator.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;