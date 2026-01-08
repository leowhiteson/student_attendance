// src/components/Reports/AttendanceReport.jsx
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { students, attendanceRecords, getStudentAttendance } from '../../utils/mockData';

const AttendanceReport = () => {
  const { currentUser, isAdmin } = useAuth();
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  // Filter students based on role
  const availableStudents = isAdmin
    ? students
    : students.filter(s => s.teacherId === currentUser.id);

  // Calculate attendance summary
  const calculateSummary = (studentId) => {
    const allAttendance = getStudentAttendance(studentId);
    const monthAttendance = allAttendance.filter(
      a => a.date.startsWith(selectedMonth)
    );

    const present = monthAttendance.filter(a => a.status === 'present').length;
    const absent = monthAttendance.filter(a => a.status === 'absent').length;
    const total = present + absent;
    const percentage = total > 0 ? ((present / total) * 100).toFixed(2) : 0;

    return { present, absent, total, percentage };
  };

  // Get all students summary for the selected month
  const getAllStudentsSummary = () => {
    return availableStudents.map(student => {
      const summary = calculateSummary(student.id);
      return {
        ...student,
        ...summary
      };
    });
  };

  const studentsSummary = getAllStudentsSummary();

  // Get detailed attendance for selected student
  const getDetailedAttendance = () => {
    if (!selectedStudent) return [];
    
    const allAttendance = getStudentAttendance(parseInt(selectedStudent));
    return allAttendance
      .filter(a => a.date.startsWith(selectedMonth))
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  const detailedAttendance = getDetailedAttendance();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Attendance Reports</h1>

      <div style={styles.filtersCard}>
        <div style={styles.filterGroup}>
          <label style={styles.label}>Select Month:</label>
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            style={styles.input}
            max={new Date().toISOString().slice(0, 7)}
          />
        </div>

        <div style={styles.filterGroup}>
          <label style={styles.label}>Select Student (for details):</label>
          <select
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
            style={styles.input}
          >
            <option value="">-- Select Student --</option>
            {availableStudents.map(student => (
              <option key={student.id} value={student.id}>
                {student.rollNo} - {student.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Monthly Summary for All Students */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>
          Monthly Summary - {new Date(selectedMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </h2>
        <div style={styles.tableCard}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th style={styles.th}>Roll No</th>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Class</th>
                <th style={styles.th}>Present</th>
                <th style={styles.th}>Absent</th>
                <th style={styles.th}>Total Days</th>
                <th style={styles.th}>Attendance %</th>
              </tr>
            </thead>
            <tbody>
              {studentsSummary.map((student) => (
                <tr key={student.id} style={styles.tableRow}>
                  <td style={styles.td}>{student.rollNo}</td>
                  <td style={styles.td}>{student.name}</td>
                  <td style={styles.td}>{student.class}</td>
                  <td style={styles.td}>
                    <span style={{ ...styles.badge, backgroundColor: '#27ae60' }}>
                      {student.present}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <span style={{ ...styles.badge, backgroundColor: '#e74c3c' }}>
                      {student.absent}
                    </span>
                  </td>
                  <td style={styles.td}>{student.total}</td>
                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.percentage,
                        color: student.percentage >= 75 ? '#27ae60' : '#e74c3c'
                      }}
                    >
                      {student.percentage}%
                    </span>
                  </td>
                </tr>
              ))}
              {studentsSummary.length === 0 && (
                <tr>
                  <td colSpan="7" style={{ ...styles.td, textAlign: 'center', color: '#7f8c8d' }}>
                    No attendance records found for this month
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Attendance for Selected Student */}
      {selectedStudent && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>
            Detailed Attendance - {availableStudents.find(s => s.id === parseInt(selectedStudent))?.name}
          </h2>
          <div style={styles.tableCard}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeader}>
                  <th style={styles.th}>Date</th>
                  <th style={styles.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {detailedAttendance.map((record, index) => (
                  <tr key={index} style={styles.tableRow}>
                    <td style={styles.td}>
                      {new Date(record.date).toLocaleDateString('en-IN')}
                    </td>
                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.statusBadge,
                          backgroundColor: record.status === 'present' ? '#27ae60' : '#e74c3c'
                        }}
                      >
                        {record.status === 'present' ? '✅ Present' : '❌ Absent'}
                      </span>
                    </td>
                  </tr>
                ))}
                {detailedAttendance.length === 0 && (
                  <tr>
                    <td colSpan="2" style={{ ...styles.td, textAlign: 'center', color: '#7f8c8d' }}>
                      No attendance records found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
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
    marginBottom: '2rem'
  },
  filtersCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem'
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  label: {
    color: '#2c3e50',
    fontWeight: '600'
  },
  input: {
    padding: '0.75rem',
    border: '1px solid #bdc3c7',
    borderRadius: '4px',
    fontSize: '1rem'
  },
  section: {
    marginBottom: '3rem'
  },
  sectionTitle: {
    color: '#2c3e50',
    marginBottom: '1rem',
    fontSize: '1.5rem'
  },
  tableCard: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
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
  },
  badge: {
    padding: '0.25rem 0.75rem',
    borderRadius: '12px',
    color: 'white',
    fontWeight: '600',
    fontSize: '0.9rem'
  },
  percentage: {
    fontWeight: '700',
    fontSize: '1.1rem'
  },
  statusBadge: {
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    color: 'white',
    fontWeight: '600',
    display: 'inline-block'
  }
};

export default AttendanceReport;