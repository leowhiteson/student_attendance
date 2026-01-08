// src/components/Admin/Dashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { teachers, students, attendanceRecords } from '../../utils/mockData';

const Dashboard = () => {
  // Calculate statistics
  const totalTeachers = teachers.length;
  const totalStudents = students.length;
  const todayDate = new Date().toISOString().split('T')[0];
  const todayAttendance = attendanceRecords.filter(a => a.date === todayDate);
  const presentToday = todayAttendance.filter(a => a.status === 'present').length;

  const stats = [
    {
      title: 'Total Teachers',
      value: totalTeachers,
      icon: '👨‍🏫',
      color: '#3498db',
      link: '/admin/teachers'
    },
    {
      title: 'Total Students',
      value: totalStudents,
      icon: '👨‍🎓',
      color: '#2ecc71',
      link: '/admin/students'
    },
    {
      title: 'Present Today',
      value: presentToday,
      icon: '✅',
      color: '#27ae60',
      link: '/admin/reports'
    }
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Admin Dashboard</h1>
      <p style={styles.subtitle}>Overview of your institution</p>

      <div style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <Link
            key={index}
            to={stat.link}
            style={{ ...styles.statCard, borderTop: `4px solid ${stat.color}`, textDecoration: 'none' }}
          >
            <div style={styles.statIcon}>{stat.icon}</div>
            <div style={styles.statInfo}>
              <h3 style={styles.statValue}>{stat.value}</h3>
              <p style={styles.statTitle}>{stat.title}</p>
            </div>
          </Link>
        ))}
      </div>

      <div style={styles.quickActions}>
        <h2 style={styles.sectionTitle}>Quick Actions</h2>
        <div style={styles.actionButtons}>
          <Link to="/admin/teachers" style={styles.actionBtn}>
            ➕ Add Teacher
          </Link>
          <Link to="/admin/students" style={styles.actionBtn}>
            ➕ Add Student
          </Link>
          <Link to="/admin/reports" style={styles.actionBtn}>
            📊 View Reports
          </Link>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  },
  title: {
    fontSize: '2rem',
    color: '#2c3e50',
    marginBottom: '0.5rem'
  },
  subtitle: {
    color: '#7f8c8d',
    marginBottom: '2rem'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '3rem'
  },
  statCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    transition: 'transform 0.2s, box-shadow 0.2s',
    cursor: 'pointer'
  },
  statIcon: {
    fontSize: '3rem'
  },
  statInfo: {
    flex: 1
  },
  statValue: {
    fontSize: '2rem',
    color: '#2c3e50',
    margin: '0 0 0.5rem 0'
  },
  statTitle: {
    color: '#7f8c8d',
    margin: 0,
    fontSize: '0.9rem'
  },
  quickActions: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  sectionTitle: {
    color: '#2c3e50',
    marginBottom: '1.5rem'
  },
  actionButtons: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap'
  },
  actionBtn: {
    padding: '1rem 1.5rem',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    textDecoration: 'none',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  }
};

export default Dashboard;