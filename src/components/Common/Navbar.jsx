// src/components/Common/Navbar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { currentUser, logout, isAdmin, isTeacher } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <Link to="/" style={styles.brand}>
          📚 Attendance Tracker
        </Link>

        <div style={styles.navLinks}>
          {isAdmin && (
            <>
              <Link to="/admin/dashboard" style={styles.link}>
                Dashboard
              </Link>
              <Link to="/admin/teachers" style={styles.link}>
                Teachers
              </Link>
              <Link to="/admin/students" style={styles.link}>
                Students
              </Link>
              <Link to="/admin/reports" style={styles.link}>
                Reports
              </Link>
            </>
          )}

          {isTeacher && (
            <>
              <Link to="/teacher/dashboard" style={styles.link}>
                Dashboard
              </Link>
              <Link to="/teacher/attendance" style={styles.link}>
                Mark Attendance
              </Link>
              <Link to="/teacher/reports" style={styles.link}>
                Reports
              </Link>
            </>
          )}

          {currentUser && (
            <div style={styles.userSection}>
              <span style={styles.userName}>
                👤 {currentUser.name} ({currentUser.role})
              </span>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: '#2c3e50',
    padding: '1rem 0',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap'
  },
  brand: {
    color: 'white',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    textDecoration: 'none'
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    flexWrap: 'wrap'
  },
  link: {
    color: '#ecf0f1',
    textDecoration: 'none',
    fontSize: '1rem',
    transition: 'color 0.3s'
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  },
  userName: {
    color: '#ecf0f1',
    fontSize: '0.9rem'
  },
  logoutBtn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem'
  }
};

export default Navbar;