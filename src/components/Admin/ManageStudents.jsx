// src/components/Admin/ManageStudents.jsx
import React, { useState, useEffect } from 'react';
import { students, teachers, addStudent, updateStudent, deleteStudent } from '../../utils/mockData';

const ManageStudents = () => {
  const [studentList, setStudentList] = useState([]);
  const [teacherList, setTeacherList] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    rollNo: '',
    class: '',
    teacherId: '',
    email: '',
    phone: ''
  });

  // Load data on component mount and when form is toggled
  useEffect(() => {
    refreshData();
  }, [showForm]);

  const refreshData = () => {
    setStudentList([...students]);
    setTeacherList([...teachers]);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const dataToSave = {
      ...formData,
      teacherId: parseInt(formData.teacherId)
    };

    if (editingStudent) {
      updateStudent(editingStudent.id, dataToSave);
    } else {
      addStudent(dataToSave);
    }

    refreshData();
    resetForm();
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setFormData({
      name: student.name,
      rollNo: student.rollNo,
      class: student.class,
      teacherId: student.teacherId.toString(),
      email: student.email,
      phone: student.phone
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      deleteStudent(id);
      refreshData();
    }
  };

  const resetForm = () => {
    setFormData({ name: '', rollNo: '', class: '', teacherId: '', email: '', phone: '' });
    setEditingStudent(null);
    setShowForm(false);
  };

  const getTeacherName = (teacherId) => {
    const teacher = teacherList.find(t => t.id === teacherId);
    return teacher ? teacher.name : 'Not Assigned';
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Manage Students</h1>
        <button
          onClick={() => {
            setShowForm(!showForm);
            if (!showForm) refreshData(); // Refresh when opening form
          }}
          style={styles.addBtn}
        >
          {showForm ? '✕ Cancel' : '➕ Add Student'}
        </button>
      </div>

      {showForm && (
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>
            {editingStudent ? 'Edit Student' : 'Add New Student'}
          </h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formRow}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  style={styles.input}
                  required
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Roll No *</label>
                <input
                  type="text"
                  name="rollNo"
                  value={formData.rollNo}
                  onChange={handleInputChange}
                  style={styles.input}
                  required
                />
              </div>
            </div>

            <div style={styles.formRow}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Class *</label>
                <input
                  type="text"
                  name="class"
                  value={formData.class}
                  onChange={handleInputChange}
                  style={styles.input}
                  placeholder="e.g., 10th A"
                  required
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Assign Teacher *</label>
                <select
                  name="teacherId"
                  value={formData.teacherId}
                  onChange={handleInputChange}
                  style={styles.input}
                  required
                >
                  <option value="">Select Teacher</option>
                  {teacherList.length > 0 ? (
                    teacherList.map(teacher => (
                      <option key={teacher.id} value={teacher.id}>
                        {teacher.name} - {teacher.subject}
                      </option>
                    ))
                  ) : (
                    <option value="" disabled>No teachers available</option>
                  )}
                </select>
                {teacherList.length === 0 && (
                  <small style={{ color: '#e74c3c', marginTop: '0.5rem' }}>
                    Please add teachers first from the Teachers page
                  </small>
                )}
              </div>
            </div>

            <div style={styles.formRow}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  style={styles.input}
                  required
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  style={styles.input}
                  required
                />
              </div>
            </div>

            <div style={styles.formActions}>
              <button type="submit" style={styles.submitBtn}>
                {editingStudent ? '💾 Update' : '➕ Add'}
              </button>
              <button type="button" onClick={resetForm} style={styles.cancelBtn}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={styles.tableCard}>
        {studentList.length === 0 ? (
          <div style={styles.emptyState}>
            <p style={styles.emptyText}>📚 No students added yet</p>
            <button onClick={() => setShowForm(true)} style={styles.addBtn}>
              Add First Student
            </button>
          </div>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th style={styles.th}>Roll No</th>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Class</th>
                <th style={styles.th}>Teacher</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Phone</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {studentList.map((student) => (
                <tr key={student.id} style={styles.tableRow}>
                  <td style={styles.td}>{student.rollNo}</td>
                  <td style={styles.td}>{student.name}</td>
                  <td style={styles.td}>{student.class}</td>
                  <td style={styles.td}>{getTeacherName(student.teacherId)}</td>
                  <td style={styles.td}>{student.email}</td>
                  <td style={styles.td}>{student.phone}</td>
                  <td style={styles.td}>
                    <button
                      onClick={() => handleEdit(student)}
                      style={{ ...styles.actionBtn, backgroundColor: '#3498db' }}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(student.id)}
                      style={{ ...styles.actionBtn, backgroundColor: '#e74c3c' }}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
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
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem'
  },
  title: {
    fontSize: '2rem',
    color: '#2c3e50'
  },
  addBtn: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600'
  },
  formCard: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '2rem'
  },
  formTitle: {
    color: '#2c3e50',
    marginBottom: '1.5rem'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  formRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column'
  },
  label: {
    marginBottom: '0.5rem',
    color: '#2c3e50',
    fontWeight: '500'
  },
  input: {
    padding: '0.75rem',
    border: '1px solid #bdc3c7',
    borderRadius: '4px',
    fontSize: '1rem'
  },
  formActions: {
    display: 'flex',
    gap: '1rem',
    marginTop: '1rem'
  },
  submitBtn: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600'
  },
  cancelBtn: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#95a5a6',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600'
  },
  tableCard: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    overflow: 'auto'
  },
  emptyState: {
    padding: '3rem',
    textAlign: 'center'
  },
  emptyText: {
    fontSize: '1.2rem',
    color: '#7f8c8d',
    marginBottom: '1.5rem'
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
  actionBtn: {
    padding: '0.5rem 1rem',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginRight: '0.5rem',
    fontSize: '0.9rem'
  }
};

export default ManageStudents;