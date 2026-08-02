import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import axios from 'axios';

const MyBookings = () => {
  const { user, logout } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get('/api/bookings/my-bookings');
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await axios.delete(`/api/bookings/${bookingId}`);
        fetchBookings();
      } catch (error) {
        alert('Error cancelling booking');
      }
    }
  };

  if (loading) {
    return (
      <div className="login-container">
        <div style={{ textAlign: 'center', color: '#96A78D' }}>Loading your bookings...</div>
      </div>
    );
  }

  return (
    <div>
      <header className="header">
        <div className="navbar">
          <h1>📋 My Bookings</h1>
          <div className="nav-links">
            <span>Welcome, {user?.name}!</span>
            <Link to="/dashboard" className="btn btn-secondary">Back to Desks</Link>
            <button onClick={logout} className="btn btn-primary">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="dashboard-header">
          <div>
            <h2>Your Bookings</h2>
            <p style={{ color: '#96A78D', marginTop: '0.5rem' }}>
              You have {bookings.length} booking{bookings.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {bookings.length === 0 ? (
          <div className="welcome-message">
            <h3>No bookings yet</h3>
            <p>Start by booking a desk from the dashboard!</p>
            <Link to="/dashboard" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              Book a Desk
            </Link>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Desk Number</th>
                <th>Location</th>
                <th>Booking Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(booking => (
                <tr key={booking.id}>
                  <td>🪑 {booking.Desk?.desk_number}</td>
                  <td>📍 {booking.Desk?.location}</td>
                  <td>{new Date(booking.booking_date).toLocaleDateString()}</td>
                  <td>
                    <span className={`status-badge ${booking.status === 'active' ? 'status-available' : 'status-booked'}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    {booking.status === 'active' && (
                      <button 
                        onClick={() => handleCancelBooking(booking.id)}
                        className="btn btn-danger"
                      >
                        ❌ Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default MyBookings;