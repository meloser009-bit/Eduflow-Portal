import React, { useState } from 'react';
import './Register.css';

const Register = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [course, setCourse] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    
    // Quick alert box to verify the button actions are captured flawlessly
    alert(`Registration Successful for ${name}! Moving to login gate...`);
    
    // Kick the user straight to the login interface so they can sign in
    onNavigate('login');
  };

  return (
    <div className="register-page-container">
      <div className="register-form-card">
        
        <div className="register-card-header">
          <h2>Create Student Account</h2>
          <p>Join the secure institutional digital portal network system.</p>
        </div>

        <form onSubmit={handleRegisterSubmit}>
          
          {/* Dual Column Layout Row */}
          <div className="register-form-row">
            <div className="register-input-group">
              <label>Full Name</label>
              <input 
                type="text" 
                placeholder="Albin Joseph T" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="register-text-input" 
                required 
              />
            </div>
            <div className="register-input-group">
              <label>KTU Roll Number</label>
              <input 
                type="text" 
                placeholder="Nie25cs013" 
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                className="register-text-input" 
                required 
              />
            </div>
          </div>

          {/* Department Designation field */}
          <div className="register-input-group">
            <label>Enrolled Course / Department</label>
            <input 
              type="text" 
              placeholder="Computer Science & Engineering" 
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="register-text-input" 
              required 
            />
          </div>

          {/* Institutional Email Address Box */}
          <div className="register-input-group">
            <label>Academic Email Address</label>
            <input 
              type="email" 
              placeholder="albin@school.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="register-text-input" 
              required 
            />
          </div>

          {/* Password Entry */}
          <div className="register-input-group">
            <label>Choose Account Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="register-text-input" 
              required 
            />
          </div>

          {/* Execution Submission Element */}
          <button type="submit" className="btn-register-action-submit">
            Register Academic Profile
          </button>
        </form>

        {/* Alternate Flow Action Toggle link */}
        <p className="register-card-switch-text">
          Already registered? <button type="button" onClick={() => onNavigate('login')} className="register-inline-link">Sign In here</button>
        </p>

      </div>
    </div>
  );
};

export default Register;