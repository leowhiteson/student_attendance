// src/components/Teacher/MarkAttendance.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { students, markAttendance, getAttendanceByDate } from '../../utils/mockData';

const MarkAttendance = () => {
  const { currentUser } = useAuth();
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [attendance, setAttendance] = useState({});
  const [saved, setSaved] = useState(false);

  // Get students assigned to this teacher
  const myStudents = students.filter(s => s.teacherId === currentUser.id);

  // Load existing attendance when date changes
  useEffect(() => {
    loadAttendance();
  }, [selectedDate]);

  const loadAttendance = () => {
    const existingAttendance = getAttendanceByDate(selectedDate, currentUser.id);
    const attendanceMap = {};

    myStudents.forEach(student => {
      const record = existingAttendance.find(a => a.studentId === student.id);
      attendanceMap[student.id] = record ? record.status : '';
    });

    setAttendance(attendanceMap);
    setSaved(false);
  };

  const handleAttendanceChange = (studentId, status) => {
    setAttendance({
      ...attendance,
      [studentId]: status
    });
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark attendance for all students
    Object.entries(attendance).forEach(([studentId, status]) => {
      if (status) {
        markAttendance(
          parseInt(studentId),
          selectedDate,
          status,
          currentUser.id
        );
      }
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const markAllPresent = () => {
    const newAttendance = {};
    myStudents.forEach(student => {
      newAttendance[student.id] = 'present';
    });
    setAttendance(newAttendance);
    setSaved(false);
  };

  const markAllAbsent = () => {
    const newAttendance = {};
    myStudents.forEach(student => {
      newAttendance[student.id] = 'absent';
    });
    setAttendance(newAttendance);
    setSaved(false);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Mark Attendance</h1>

      <div style={styles.controlsCard}>
        <div style={styles.dateControl}>
          <label style={styles.label}>Select Date:</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            style={styles.dateInput}
          />
        </div>

        <div style={styles.bulkActions}>
          <button onClick={markAllPresent} style={styles.bulkBtn}>
            ✅ Mark All Present
          </button>
          <button onClick={markAllAbsent} style={{ ...styles.bulkBtn, backgroundColor: '#e74c3c' }}>
            ❌ Mark All Absent
          </button>
        </div>
      </div>

      {saved && (
        <div style={styles.successMessage}>
          ✅ Attendance saved successfully!
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={styles.tableCard}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th style={styles.th}>Roll No</th>
                <th style={styles.th}>Student Name</th>
                <th style={styles.th}>Class</th>
                <th style={styles.th}>Attendance</th>
              </tr>
            </thead>
            <tbody>
              {myStudents.length > 0 ? (
                myStudents.map((student) => (
                  <tr key={student.id} style={styles.tableRow}>
                    <td style={styles.td}>{student.rollNo}</td>
                    <td style={styles.td}>{student.name}</td>
                    <td style={styles.td}>{student.class}</td>
                    <td style={styles.td}>
                      <div style={styles.radioGroup}>
                        <label style={styles.radioLabel}>
                          <input
                            type="radio"
                            name={`attendance-${student.id}`}
                            value="present"
                            checked={attendance[student.id] === 'present'}
                            onChange={() => handleAttendanceChange(student.id, 'present')}
                            style={styles.radio}
                          />
                          <span style={styles.radioText}>Present</span>
                        </label>
                        <label style={styles.radioLabel}>
                          <input
                            type="radio"
                            name={`attendance-${student.id}`}
                            value="absent"
                            checked={attendance[student.id] === 'absent'}
                            onChange={() => handleAttendanceChange(student.id, 'absent')}
                            style={styles.radio}
                          />
                          <span style={styles.radioText}>Absent</span>
                        </label>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ ...styles.td, textAlign: 'center', color: '#7f8c8d' }}>
                    No students assigned to you
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {myStudents.length > 0 && (
          <div style={styles.submitSection}>
            <button type="submit" style={styles.submitBtn}>
              💾 Save Attendance
            </button>
          </div>
        )}
      </form>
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
  controlsCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem'
  },
  dateControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  },
  label: {
    color: '#2c3e50',
    fontWeight: '600'
  },
  dateInput: {
    padding: '0.75rem',
    border: '1px solid #bdc3c7',
    borderRadius: '4px',
    fontSize: '1rem'
  },
  bulkActions: {
    display: 'flex',
    gap: '1rem'
  },
  bulkBtn: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600'
  },
  successMessage: {
    backgroundColor: '#27ae60',
    color: 'white',
    padding: '1rem',
    borderRadius: '4px',
    marginBottom: '1rem',
    textAlign: 'center',
    fontWeight: '600'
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
  radioGroup: {
    display: 'flex',
    gap: '2rem'
  },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    cursor: 'pointer'
  },
  radio: {
    cursor: 'pointer',
    width: '18px',
    height: '18px'
  },
  radioText: {
    color: '#2c3e50'
  },
  submitSection: {
    marginTop: '2rem',
    textAlign: 'center'
  },
  submitBtn: {
    padding: '1rem 3rem',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1.1rem',
    fontWeight: '600'
  }
};

export default MarkAttendance;