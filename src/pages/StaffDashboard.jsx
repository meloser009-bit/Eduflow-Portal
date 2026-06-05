import React, { useState, useEffect } from 'react';
import './StaffDashboard.css';

const StaffDashboard = ({ user, onNavigate }) => {
  const isAdmin = user?.role === 'admin';

  // 📊 Core Student Database Registry
  const [students, setStudents] = useState([
    { id: 1, name: "ALBIN JOSEPH T", roll: "Nie25cs013", dept: "CSE", marks: 92, attendance: "94.2%" },
    { id: 2, name: "BHAVYA SHARMA", roll: "Nie25cs022", dept: "CSE", marks: 95, attendance: "96.5%" },
    { id: 3, name: "PUNYA K", roll: "Nie25cs045", dept: "ECE", marks: 88, attendance: "91.0%" },
    { id: 4, name: "ARJUN V", roll: "Nie25cs011", dept: "MECH", marks: 84, attendance: "89.3%" }
  ]);

  // States managing target selection and detailed fields
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [editName, setEditName] = useState('');
  const [editRoll, setEditRoll] = useState('');
  const [editDept, setEditDept] = useState('');
  const [editMarks, setEditMarks] = useState('');
  const [editAttendance, setEditAttendance] = useState('');

  // 🔄 DYNAMIC AUTOPREFILL BUFFER: Whenever a row is picked, load all profile values instantly
  useEffect(() => {
    if (selectedStudentId) {
      const target = students.find(s => s.id === parseInt(selectedStudentId));
      if (target) {
        setEditName(target.name);
        setEditRoll(target.roll);
        setEditDept(target.dept);
        setEditMarks(target.marks);
        setEditAttendance(target.attendance);
      }
    } else {
      // Clear fields if selector is reset
      setEditName('');
      setEditRoll('');
      setEditDept('');
      setEditMarks('');
      setEditAttendance('');
    }
  }, [selectedStudentId, students]);

  // 💾 OVERHAULED GLOBAL MODIFIER: Commits changes for ALL edited string matrices to the row
  const handleUpdateProfile = (e) => {
    e.preventDefault();
    if (!selectedStudentId) return;

    setStudents(students.map(student => 
      student.id === parseInt(selectedStudentId) 
        ? { 
            ...student, 
            name: editName.toUpperCase(), 
            roll: editRoll, 
            dept: editDept.toUpperCase(), 
            marks: parseInt(editMarks), 
            attendance: editAttendance.endsWith('%') ? editAttendance : `${editAttendance}%`
          } 
        : student
    ));
    
    alert(`System Ledger Updated: Profile records for ${editName} overwritten successfully.`);
    setSelectedStudentId(''); // Flush inspector inputs
  };

  const handleDeleteRecord = (id, studentName) => {
    const confirmPurge = window.confirm(`⚠️ CRITICAL ACTION: Permanently drop the entire academic entry row for ${studentName}? This cannot be undone.`);
    if (confirmPurge) {
      setStudents(students.filter(student => student.id !== id));
      if (selectedStudentId === id.toString()) setSelectedStudentId('');
    }
  };

  return (
    <div className="admin-dashboard-wrapper">
      
      <header className="admin-action-strip">
        <div className="admin-strip-branding">
          <span className={`role-badge ${isAdmin ? 'badge-superadmin' : 'badge-faculty'}`}>
            {isAdmin ? '🛡️ SYSTEM SUPERADMIN' : '📖 FACULTY PORTAL'}
          </span>
          <h1>{isAdmin ? 'Central Control Center' : 'Academic Grading Desk'}</h1>
        </div>
        <button onClick={() => onNavigate('home')} className="btn-admin-logout">
          🚪 Secure Logout
        </button>
      </header>

      <div className="admin-grid-layout">
        
        {/* LEFT COMPONENT: MASTER STUDENT MATRIX SHEET */}
        <main className="admin-main-panel">
          <div className="database-card-wrapper">
            <div className="card-header-flex">
              <h3>📁 Core Academic Database Rows</h3>
              <span className="live-pill">● LIVE ENGINE</span>
            </div>
            
            <div className="table-responsive-scroll">
              <table className="db-data-table">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Roll Number</th>
                    <th>Department</th>
                    <th>Performance</th>
                    <th>Attendance</th>
                    {isAdmin && <th className="text-center">System Clearance Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr 
                      key={student.id} 
                      className={`table-row-item ${selectedStudentId === student.id.toString() ? 'row-inspecting' : ''}`}
                      onClick={() => setSelectedStudentId(student.id.toString())}
                      title="Click to load full profile into modification tool"
                    >
                      <td className="font-bold-dark">{student.name}</td>
                      <td><code>{student.roll}</code></td>
                      <td><span className="dept-pill">{student.dept}</span></td>
                      <td className="font-bold-purple">{student.marks}%</td>
                      <td>{student.attendance}</td>
                      {isAdmin && (
                        <td className="text-center" onClick={(e) => e.stopPropagation()}>
                          <button 
                            onClick={() => handleDeleteRecord(student.id, student.name)} 
                            className="btn-table-action-delete"
                          >
                            🗑️ Delete Row
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="table-tip-footer">💡 <em>Pro-tip: Click directly on any row inside the table to immediately open its deep profile variables below.</em></p>
          </div>
        </main>

        {/* RIGHT COMPONENT: DEEP INPECTOR VARIABLE INJECTOR FORM */}
        <aside className="admin-side-panel">
          
          <div className="control-card-wrapper">
            <h3>🔍 Full Profile Inspector & Editor</h3>
            <p className="card-instruction-text">Select a student record to modify personal identifying details, department streams, and core metrics.</p>
            
            <form onSubmit={handleUpdateProfile} className="admin-panel-form">
              
              <div className="form-input-block">
                <label>Active Target Profile</label>
                <select 
                  value={selectedStudentId} 
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="admin-panel-input selector-highlight"
                >
                  <option value="">-- Click table row or choose here --</option>
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.roll})</option>
                  ))}
                </select>
              </div>

              {/* Conditionally hide or lock input fields until a real student data block is targeted */}
              {selectedStudentId ? (
                <div className="inspector-fields-fadein">
                  
                  <div className="form-input-block">
                    <label>Edit Student Full Name</label>
                    <input 
                      type="text" 
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="admin-panel-input"
                      required 
                    />
                  </div>

                  <div className="form-input-row-flex">
                    <div className="form-input-block">
                      <label>Roll Number</label>
                      <input 
                        type="text" 
                        value={editRoll}
                        onChange={(e) => setEditRoll(e.target.value)}
                        className="admin-panel-input"
                        required 
                      />
                    </div>
                    <div className="form-input-block">
                      <label>Department</label>
                      <input 
                        type="text" 
                        value={editDept}
                        onChange={(e) => setEditDept(e.target.value)}
                        className="admin-panel-input"
                        required 
                      />
                    </div>
                  </div>

                  <div className="form-input-row-flex">
                    <div className="form-input-block">
                      <label>Score Matrix (%)</label>
                      <input 
                        type="number" 
                        min="0" max="100"
                        value={editMarks}
                        onChange={(e) => setEditMarks(e.target.value)}
                        className="admin-panel-input"
                        required 
                      />
                    </div>
                    <div className="form-input-block">
                      <label>Attendance Tracker</label>
                      <input 
                        type="text" 
                        value={editAttendance}
                        onChange={(e) => setEditAttendance(e.target.value)}
                        className="admin-panel-input"
                        placeholder="e.g. 95%"
                        required 
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-execute-modification">
                    💾 Commit Global Record Rewrite
                  </button>
                  
                  <button type="button" onClick={() => setSelectedStudentId('')} className="btn-cancel-inspection">
                    Clear Workspace
                  </button>

                </div>
              ) : (
                <div className="inspector-fallback-notice">
                  <span className="notice-icon">📋</span>
                  <p>No student card loaded. Choose a listing row from the central database ledger to inspect parameters.</p>
                </div>
              )}

            </form>
          </div>

          <div className={`control-card-wrapper safety-status-box ${isAdmin ? 'admin-unlocked' : 'faculty-locked'}`}>
            <h3>🛡️ Administrative Security Node</h3>
            {isAdmin ? (
              <div className="security-alert-unlocked">
                <div className="pulse-alert-icon">⚠️</div>
                <p><strong>System Clearances: Unlocked.</strong> You have master deletion keys active. Purging an element completely drops it from the local cache system array.</p>
              </div>
            ) : (
              <div className="security-alert-locked">
                <div className="lock-icon">🔒</div>
                <p><strong>Deletions Restricted.</strong> Row deletion tools are restricted to SuperAdmin tiers. Faculty accounts can edit details but cannot drop database rows.</p>
              </div>
            )}
          </div>

        </aside>

      </div>

    </div>
  );
};

export default StaffDashboard;