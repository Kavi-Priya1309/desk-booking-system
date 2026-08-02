import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Login = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const result = await login(loginData.email, loginData.password);
    
    if (!result.success) {
      setError(result.message);
    }
    
    setIsLoading(false);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (registerData.password !== registerData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (registerData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    if (!registerData.name.trim()) {
      setError('Please enter your full name');
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post('/api/employees', {
        name: registerData.name.trim(),
        email: registerData.email.toLowerCase(),
        password: registerData.password
      });

      setSuccess('🎉 Registration successful! Please login with your credentials.');
      setActiveTab('login');
      setRegisterData({ name: '', email: '', password: '', confirmPassword: '' });
      setLoginData({ email: registerData.email, password: '' });
    } catch (error) {
      setError(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getPasswordStrength = (password) => {
    if (password.length === 0) return { text: '', strength: '' };
    if (password.length < 6) return { text: 'Too short', strength: 'weak' };
    if (password.length < 8) return { text: 'Medium', strength: 'medium' };
    return { text: 'Strong', strength: 'strong' };
  };

  const passwordStrength = getPasswordStrength(registerData.password);

  return (
    <div className="login-container">
      <div className="auth-form">
        <div className="form-header">
          <h2>DeskFlow</h2>
          <p>Book your perfect workspace</p>
        </div>
        
        <div className="auth-tabs">
          <button 
            className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => { setActiveTab('login'); setError(''); setSuccess(''); }}
          >
            🔐 Login
          </button>
          <button 
            className={`auth-tab ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => { setActiveTab('register'); setError(''); setSuccess(''); }}
          >
            👤 Register
          </button>
        </div>

        {error && (
          <div className="error-message">
            <span>⚠️</span>
            {error}
          </div>
        )}
        
        {success && (
          <div className="success-message">
            <span>✅</span>
            {success}
          </div>
        )}

        {activeTab === 'login' && (
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="login-email">Email Address</label>
              <span className="input-icon">📧</span>
              <input
                id="login-email"
                type="email"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                required
                placeholder="Enter your email address"
                disabled={isLoading}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <span className="input-icon">🔒</span>
              <input
                id="login-password"
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                required
                placeholder="Enter your password"
                disabled={isLoading}
              />
            </div>
            
            <div className="form-actions">
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isLoading}
              >
                {isLoading ? <span className="loading-spinner"></span> : '🚀'}
                {isLoading ? ' Signing In...' : ' Sign In'}
              </button>
            </div>

            <div className="demo-hint">
              <p>Need access? Contact administrator for credentials</p>
            </div>
          </form>
        )}

        {activeTab === 'register' && (
          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label htmlFor="register-name">Full Name</label>
              <span className="input-icon">👤</span>
              <input
                id="register-name"
                type="text"
                value={registerData.name}
                onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                required
                placeholder="Enter your full name"
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="register-email">Email Address</label>
              <span className="input-icon">📧</span>
              <input
                id="register-email"
                type="email"
                value={registerData.email}
                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                required
                placeholder="Enter your email address"
                disabled={isLoading}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="register-password">Password</label>
              <span className="input-icon">🔒</span>
              <input
                id="register-password"
                type="password"
                value={registerData.password}
                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                required
                placeholder="Create a password (min. 6 characters)"
                minLength="6"
                disabled={isLoading}
              />
              {registerData.password && (
                <div className={`password-strength password-${passwordStrength.strength}`}>
                  Password strength: {passwordStrength.text}
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="register-confirm">Confirm Password</label>
              <span className="input-icon">✅</span>
              <input
                id="register-confirm"
                type="password"
                value={registerData.confirmPassword}
                onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                required
                placeholder="Confirm your password"
                disabled={isLoading}
              />
            </div>
            
            <div className="form-actions">
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isLoading}
              >
                {isLoading ? <span className="loading-spinner"></span> : '✨'}
                {isLoading ? ' Creating Account...' : ' Create Account'}
              </button>
              
              <button 
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setRegisterData({ name: '', email: '', password: '', confirmPassword: '' });
                  setError('');
                }}
                disabled={isLoading}
              >
                🗑️ Clear
              </button>
            </div>

            <div className="demo-hint">
              <p>Already have an account? <strong onClick={() => setActiveTab('login')} style={{cursor: 'pointer', color: '#96A78D'}}>Sign in here</strong></p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;