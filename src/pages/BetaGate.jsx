import React from 'react';
import './BetaGate.css';

const BetaGate = ({ onNavigate }) => {
  return (
    <div className="beta-gate-container">
      <div className="beta-display-card">
        
        {/* --- GRAPHIC SHIELD ENGINE --- */}
        <div className="beta-icon-wrapper">
          <span className="pulsing-radar-ring"></span>
          <span className="beta-badge-core">🚀</span>
        </div>

        {/* --- COPY METRICS --- */}
        <h1 className="beta-main-title">EduFlow Core Beta v1.2</h1>
        <h2 className="beta-subtitle">Advanced Module Under Construction</h2>
        
        <p className="beta-description">
          This system node is currently restricted. Our engineering team is plugging in the real-time database endpoints and testing the background workers for this section. Full sync environments are rolling out soon.
        </p>

        {/* --- INTERACTIVE STAT MATRIX --- */}
        <div className="beta-progress-stats-row">
          <div className="stat-node">
            <span className="stat-label">System State</span>
            <span className="stat-value text-purple">BETA</span>
          </div>
          <div className="stat-node border-x">
            <span className="stat-label">Pipeline Load</span>
            <span className="stat-value">0.0ms</span>
          </div>
          <div className="stat-node">
            <span className="stat-label">Est. Release</span>
            <span className="stat-value text-green">Q3 2026</span>
          </div>
        </div>

        {/* --- NAV TRIGGER CONTROLLER --- */}
        <button onClick={() => onNavigate('student-dash')} className="btn-return-dashboard">
          ← Return to Student Workspace
        </button>

      </div>
    </div>
  );
};

export default BetaGate;