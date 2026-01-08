// src/components/Teacher/TeacherDashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { students, attendanceRecords } from '../../utils/mockData';

const TeacherDashboard = () => {
  const { currentUser } = useAuth();

  // Get students assigned to this teacher
  const myStudents = students.filter(s => s.teacherId === currentUser.id);
  const totalStudents = myStudents.length;

  // Get today's attendance
  const todayDate = new Date().toISOString().split('T')[0];
  const todayAttendance = attendanceRecords.filter(
    a => a.date === todayDate && a.markedBy === currentUser.id
  );
  const presentToday = todayAttendance.filter(a => a.status === 'present').length;
  const absentToday = todayAttendance.filter(a => a.status === 'absent').length;

  const stats = [
    {
      title: 'My Students',
      value: totalStudents,
      icon: '👨‍🎓',
      color: '#3498db'
    },
    {
      title: 'Present Today',
      value: presentToday,
      icon: '✅',
      color: '#27ae60'
    },
    {
      title: 'Absent Today',
      value: absentToday,
      icon: '❌',
      color: '#e74c3c'
    }
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome, {currentUser.name}!</h1>
      <p style={styles.subtitle}>Teacher Dashboard</p>

      <div style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <div
            key={index}
            style={{ ...styles.statCard, borderTop: `4px solid ${stat.color}` }}
          >
            <div style={styles.statIcon}>{stat.icon}</div>
            <div style={styles.statInfo}>
              <h3 style={styles.statValue}>{stat.value}</h3>
              <p style={styles.statTitle}>{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.quickActions}>
        <h2 style={styles.sectionTitle}>Quick Actions</h2>
        <div style={styles.actionButtons}>
          <Link to="/teacher/attendance" style={styles.actionBtn}>
            ✏️ Mark Attendance
          </Link>
          <Link to="/teacher/reports" style={styles.actionBtn}>
            📊 View Reports
          </Link>
        </div>
      </div>

      <div style={styles.studentsSection}>
        <h2 style={styles.sectionTitle}>My Students</h2>
        <div style={styles.tableCard}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th style={styles.th}>Roll No</th>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Class</th>
                <th style={styles.th}>Email</th>
              </tr>
            </thead>
            <tbody>
              {myStudents.length > 0 ? (
                myStudents.map((student) => (
                  <tr key={student.id} style={styles.tableRow}>
                    <td style={styles.td}>{student.rollNo}</td>
                    <td style={styles.td}>{student.name}</td>
                    <td style={styles.td}>{student.class}</td>
                    <td style={styles.td}>{student.email}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ ...styles.td, textAlign: 'center', color: '#7f8c8d' }}>
                    No students assigned yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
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
    gap: '1rem'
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
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '2rem'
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
    cursor: 'pointer'
  },
  studentsSection: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  tableCard: {
    overflow: 'auto'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse'
  },
  tableHeader: {
    backgroundColor: '#34495e'
  },
  th: {
    padding: '1rem',
    textAlign: 'left',
    color: 'white',
    fontWeight: '600'
  },
  tableRow: {
    borderBottom: '1px solid #ecf0f1'
  },
  td: {
    padding: '1rem'
  }
};

export default TeacherDashboard;