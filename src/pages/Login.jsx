import React, { useState, useEffect } from 'react';
import './Login.css';

const Login = ({ onNavigate, initialRole, setSessionUser }) => {
  // Syncs the selection automatically if a user clicked a direct shortcut card on the home screen
  const [role, setRole] = useState(initialRole || 'student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (initialRole) {
      setRole(initialRole);
    }
  }, [initialRole]);

  const handleFormSubmit = (e) => {
    e.preventDefault();

    // 💡 LIVE OVERWRITE: Captures user entries and injects them straight into our shared state
    const activeUserProfile = {
      name: email.split('@')[0].toUpperCase(), // Quick trick: turns "albin@domain.com" into display name "ALBIN"
      role: role,                             // 'student', 'faculty', or 'admin'
      rollNumber: role === 'student' ? "Nie25cs013" : "STAFF_2026",
      course: "Computer Science & Engineering",
      marks: 95
    };

    setSessionUser(activeUserProfile);

    // Directs the user flow to the correct workspace dashboard sheet
    if (role === 'student') {
      onNavigate('student-dash');
    } else {
      onNavigate('staff-dash'); // Teachers and Admins utilize the advanced grid table view
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-form-card">
        
        <div className="login-card-header">
          <h2>Welcome Back</h2>
          <p>Please enter your credentials to access your academic workspace.</p>
        </div>

        <form onSubmit={handleFormSubmit}>
          
          {/* Dropdown Selection Field */}
          <div className="login-input-group">
            <label>Portal Access Level</label>
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)} 
              className="login-dropdown-select"
            >
              <option value="student">Student Dashboard Gateway</option>
              <option value="faculty">Faculty / Teacher Portal</option>
              <option value="admin">Institutional SuperAdmin</option>
            </select>
          </div>

          {/* Email Text Input Field */}
          <div className="login-input-group">
            <label>Institutional Email Address</label>
            <input 
              type="email" 
              placeholder="username@domain.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="login-text-input" 
              required 
            />
          </div>

          {/* Password Input Field */}
          <div className="login-input-group">
            <label>Security Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-text-input" 
              required 
            />
          </div>

          {/* Submission Trigger */}
          <button type="submit" className="btn-auth-action-submit">
            Enter {role.toUpperCase()} Workspace
          </button>
        </form>

        {/* Sub-Navigation Controls */}
        <div className="login-card-footer-navigation">
          <p>New to the platform? <button type="button" onClick={() => onNavigate('register')} className="footer-inline-link">Create an account</button></p>
          <button type="button" onClick={() => onNavigate('home')} className="btn-back-to-landing-home">
            ← Cancel and return home
          </button>
        </div>

      </div>
    </div>
  );
};

export default Login;