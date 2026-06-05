import React from 'react';
import './StudentDashboard.css';

const StudentDashboard = ({ user, onNavigate }) => {
  // Gracefully handles fallback just in case session memory drops out
  const displayName = user?.name || "ALBIN JOSEPH T";
  const displayRoll = user?.rollNumber || "Nie25cs013";
  const displayCourse = user?.course || "Computer Science & Engineering";

  return (
    <div className="dashboard-view-wrapper">
      
      {/* --- DASHBOARD MINI-HEADER BANNER --- */}
      <header className="dashboard-action-strip">
        <div className="strip-branding">
          <span className="strip-badge">🎯 INTERNAL PORTAL</span>
          <h1>Student Workspace</h1>
        </div>
        <button onClick={() => onNavigate('home')} className="btn-dashboard-logout">
          🚪 Secure Logout
        </button>
      </header>

      {/* --- PROFILE BANNER CARD (Based on Reference UI Header) --- */}
      <section className="profile-hero-card">
        <div className="profile-flex-node">
          <div className="profile-avatar-frame">
            <div className="avatar-placeholder-initials">
              {displayName.charAt(0)}
            </div>
            <span className="status-indicator-dot"></span>
          </div>
          
          <div className="profile-meta-block">
            <h2 className="profile-user-name">{displayName}</h2>
            <div className="profile-badges-row">
              <span className="meta-badge">🆔 ROLL: {displayRoll}</span>
              <span className="meta-badge">📚 KTU STUDENT</span>
              <span className="meta-badge">✉️ {displayName.toLowerCase().replace(/\s+/g, '')}@school.edu</span>
            </div>
            <p className="profile-department-subtext">Program Flow: <strong>{displayCourse}</strong></p>
          </div>
        </div>
        
      </section>

      {/* --- CORE ANALYTICS ARCHITECTURE GRID --- */}
      <div className="dashboard-content-layout-grid">
        
        {/* LEFT COLUMN: ACCUMULATED PERFORMANCE METRICS */}
        <div className="analytics-left-column">
          
          <div className="dual-metric-cards-row">
            {/* Academic Performance Evaluation Card */}
            <div className="metric-card-base evaluation-purple-theme">
              <div className="card-top-flex">
                <span className="card-category-label">ACADEMIC EVALUATION</span>
                <span className="card-graphic-icon">📊</span>
              </div>
              <h3 className="card-main-title">Cumulative Performance</h3>
              <div className="score-display-block">
                <span className="score-bold-accent">{user?.marks || 92}%</span>
                <span className="score-denominator-scale"> / 100%</span>
              </div>
              <div className="progress-track-bar-bg">
                <div className="progress-fill-thumb" style={{ width: `${user?.marks || 92}%` }}></div>
              </div>
            </div>

            {/* Credits Counter Card */}
            <div className="metric-card-base credits-radial-theme">
              <span className="card-category-label">CURRICULUM CREDITS</span>
              <div className="radial-visual-container">
                <div className="radial-mock-circle">
                  <span className="radial-inner-number">24</span>
                  <span className="radial-inner-label">Earned</span>
                </div>
              </div>
              <p className="radial-footer-subtext">Current Semester Target: <strong>26 Credits</strong></p>
            </div>
          </div>

          {/* Long Horizontal Attendance Status Sheet */}
          <div className="metric-card-base attendance-horizontal-card">
            <div className="attendance-flex-layout">
              <div className="attendance-text-side">
                <div className="attendance-badge-icon">📅</div>
                <div>
                  <h3>94.2% Attendance Maintained</h3>
                  <p>Excellent consistency metrics across active running laboratory sessions.</p>
                </div>
              </div>
              <div className="attendance-mock-chart-bars">
                <div className="mock-chart-bar-pill fill-80"></div>
                <div className="mock-chart-bar-pill fill-95"></div>
                <div className="mock-chart-bar-pill fill-90"></div>
                <div className="mock-chart-bar-pill fill-100"></div>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: UPCOMING EVENTS & QUICK LINKS TIMELINE */}
        <aside className="analytics-right-sidebar">
          
          <div className="sidebar-card-wrapper">
            <h3 className="sidebar-section-heading">🔔 Upcoming Schedules</h3>
            
            {/* Timeline Item 1 */}
            <div className="timeline-schedule-item item-exam">
              <div className="item-type-badge badge-exam">EXAM</div>
              <h4>Data Structures & C Exam</h4>
              <p className="time-location-stamp">🕒 10:00 AM • Examination Hall 3</p>
            </div>

            {/* Timeline Item 2 */}
            <div className="timeline-schedule-item item-submission">
              <div className="item-type-badge badge-submit">SUBMISSION</div>
              <h4>IoT Agripulse Phase 1 Report</h4>
              <p className="time-location-stamp">🕒 11:59 PM • Digital Server Node</p>
            </div>
          </div>

          <div className="sidebar-card-wrapper quick-links-card">
            <h3 className="sidebar-section-heading">🛠️ Quick Access Channels</h3>
            <ul className="quick-links-navigation-list">
              <li><button onClick={() => onNavigate('beta-gate')} className="link-navigation-row"><span>📋 Download Academic Syllabus</span> <span className="arrow-icon">⬇️</span></button></li>
              <li><button onClick={() => onNavigate('beta-gate')}  className="link-navigation-row"><span>🏛️ Library Clearances Portal</span> <span className="arrow-icon">✓</span></button></li>
              <li><button onClick={() => onNavigate('beta-gate')} className="link-navigation-row"><span>💬 Contact Department Head</span> <span className="arrow-icon">✉️</span></button></li>
            </ul>
          </div>

        </aside>

      </div>

    </div>
  );
};

export default StudentDashboard;