import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import StaffDashboard from './pages/StaffDashboard';
import StudentDashboard from './pages/StudentDashboard';
import BetaGate from './pages/BetaGate';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [authRole, setAuthRole] = useState('student');

  const [sessionUser, setSessionUser] = useState({
    name: "ALBIN JOSEPH T",
    role: "student", 
    rollNumber: "Nie25cs013",
    course: "Computer Science & Engineering",
    marks: 92
  });

  // 🔄 HISTORY SYNC ENGINE: Listens to the browser back/forward buttons
  useEffect(() => {
    const handlePopState = (event) => {
      // If the user hits "Back", read the state we saved in history, or default to 'home'
      if (event.state && event.state.page) {
        setCurrentPage(event.state.page);
      } else {
        setCurrentPage('home');
      }
    };

    // Initialize the very first history state so the browser remembers 'home'
    window.history.replaceState({ page: 'home' }, '', '');

    // Attach the browser navigation listener
    window.addEventListener('popstate', handlePopState);
    
    // Clean up the listener if the component unmounts
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // 🚀 UPDATED NAVIGATOR: Pushes the new view into the browser's history timeline
  const navigateTo = (pageName) => {
    setCurrentPage(pageName);
    window.scrollTo(0, 0); 
    
    // Drop a digital breadcrumb in the browser history record
    window.history.pushState({ page: pageName }, '', `?page=${pageName}`);
  };

  const handlePathwayGate = (chosenRole) => {
    setAuthRole(chosenRole);
    setCurrentPage('login');
    // Drop a breadcrumb for this transition too
    window.history.pushState({ page: 'login' }, '', `?page=login`);
  };

  return (
    <div className="app-container">
      <main className="main-viewport">
        {currentPage === 'home' && (
          <Home 
            onNavigate={navigateTo} 
            onSelectPathway={handlePathwayGate} 
          />
        )}

        {currentPage === 'beta-gate' && (
          <BetaGate onNavigate={navigateTo} />
        )}

        {currentPage === 'login' && (
          <Login 
            onNavigate={navigateTo} 
            initialRole={authRole}
            setSessionUser={setSessionUser}
          />
        )}
        
        {currentPage === 'register' && (
          <Register 
            onNavigate={navigateTo} 
          />
        )}
        
        {currentPage === 'staff-dash' && (
          <StaffDashboard 
            user={sessionUser} 
            onNavigate={navigateTo} 
          />
        )}
        
        {currentPage === 'student-dash' && (
          <StudentDashboard 
            user={sessionUser} 
            onNavigate={navigateTo} 
          />
        )}
      </main>

      <footer className="global-footer">
        <p>&copy; 2026 EduFlow Portal. Built with React + Vite by Albin, Bhavya, Punya & Arjun.</p>
      </footer>
    </div>
  );
}

export default App;