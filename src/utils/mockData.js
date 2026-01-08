// src/utils/mockData.js

// Initialize data from localStorage or use defaults
const loadFromStorage = (key, defaultValue) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch (error) {
    return defaultValue;
  }
};

const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

// Default Users (Admin & Teachers)
const defaultUsers = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    name: 'Admin User'
  },
  {
    id: 2,
    username: 'teacher1',
    password: 'teacher123',
    role: 'teacher',
    name: 'Priya Kumar',
    email: 'priya@school.com'
  },
  {
    id: 3,
    username: 'teacher2',
    password: 'teacher123',
    role: 'teacher',
    name: 'Rajesh Sharma',
    email: 'rajesh@school.com'
  }
];

// Load users with localStorage persistence
export let users = loadFromStorage('users', defaultUsers);

// Default Teachers
const defaultTeachers = [
  {
    id: 2,
    name: 'Priya Kumar',
    email: 'priya@school.com',
    subject: 'Mathematics',
    phone: '9876543210'
  },
  {
    id: 3,
    name: 'Rajesh Sharma',
    email: 'rajesh@school.com',
    subject: 'Science',
    phone: '9876543211'
  }
];

// Default Students
const defaultStudents = [
  {
    id: 1,
    name: 'Arun Vijay',
    rollNo: 'STU001',
    class: '10th A',
    teacherId: 2,
    email: 'arun@student.com',
    phone: '9876543220'
  },
  {
    id: 2,
    name: 'Kavya Reddy',
    rollNo: 'STU002',
    class: '10th A',
    teacherId: 2,
    email: 'kavya@student.com',
    phone: '9876543221'
  },
  {
    id: 3,
    name: 'Suresh Babu',
    rollNo: 'STU003',
    class: '10th B',
    teacherId: 3,
    email: 'suresh@student.com',
    phone: '9876543222'
  },
  {
    id: 4,
    name: 'Divya Lakshmi',
    rollNo: 'STU004',
    class: '10th B',
    teacherId: 3,
    email: 'divya@student.com',
    phone: '9876543223'
  }
];

// Default Attendance Records
const defaultAttendance = [
  {
    id: 1,
    studentId: 1,
    date: '2026-01-06',
    status: 'present',
    markedBy: 2
  },
  {
    id: 2,
    studentId: 2,
    date: '2026-01-06',
    status: 'present',
    markedBy: 2
  },
  {
    id: 3,
    studentId: 1,
    date: '2026-01-05',
    status: 'absent',
    markedBy: 2
  },
  {
    id: 4,
    studentId: 2,
    date: '2026-01-05',
    status: 'present',
    markedBy: 2
  }
];

// Load data with localStorage persistence
export let teachers = loadFromStorage('teachers', defaultTeachers);
export let students = loadFromStorage('students', defaultStudents);
export let attendanceRecords = loadFromStorage('attendanceRecords', defaultAttendance);

// Teacher CRUD Functions
export const addTeacher = (teacher) => {
  const newTeacher = {
    ...teacher,
    id: Math.max(...teachers.map(t => t.id), 0) + 1
  };
  teachers.push(newTeacher);
  saveToStorage('teachers', teachers);
  
  // Create username from email (remove dots and special chars)
  let username = teacher.email.split('@')[0]; // Get part before @
  username = username.replace(/[^a-zA-Z0-9]/g, ''); // Remove dots, underscores etc
  
  // If username too short, use full email
  if (username.length < 3) {
    username = teacher.email;
  }
  
  // Also create user account for the teacher
  const newUser = {
    id: newTeacher.id,
    username: username,
    password: 'teacher123', // Default password
    role: 'teacher',
    name: teacher.name,
    email: teacher.email
  };
  users.push(newUser);
  saveToStorage('users', users);
  
  return { teacher: newTeacher, username: username };
};

export const updateTeacher = (id, updatedData) => {
  const index = teachers.findIndex(t => t.id === id);
  if (index !== -1) {
    teachers[index] = { ...teachers[index], ...updatedData };
    saveToStorage('teachers', teachers);
    return teachers[index];
  }
  return null;
};

export const deleteTeacher = (id) => {
  teachers = teachers.filter(t => t.id !== id);
  saveToStorage('teachers', teachers);
  
  // Also delete user account
  users = users.filter(u => u.id !== id);
  saveToStorage('users', users);
};

// Student CRUD Functions
export const addStudent = (student) => {
  const newStudent = {
    ...student,
    id: Math.max(...students.map(s => s.id), 0) + 1
  };
  students.push(newStudent);
  saveToStorage('students', students);
  return newStudent;
};

export const updateStudent = (id, updatedData) => {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students[index] = { ...students[index], ...updatedData };
    saveToStorage('students', students);
    return students[index];
  }
  return null;
};

export const deleteStudent = (id) => {
  students = students.filter(s => s.id !== id);
  saveToStorage('students', students);
};

// Attendance Functions
export const markAttendance = (studentId, date, status, teacherId) => {
  // Check if attendance already exists
  const existingIndex = attendanceRecords.findIndex(
    a => a.studentId === studentId && a.date === date
  );

  if (existingIndex !== -1) {
    // Update existing
    attendanceRecords[existingIndex].status = status;
    saveToStorage('attendanceRecords', attendanceRecords);
    return attendanceRecords[existingIndex];
  } else {
    // Create new
    const newRecord = {
      id: Math.max(...attendanceRecords.map(a => a.id), 0) + 1,
      studentId,
      date,
      status,
      markedBy: teacherId
    };
    attendanceRecords.push(newRecord);
    saveToStorage('attendanceRecords', attendanceRecords);
    return newRecord;
  }
};

export const getAttendanceByDate = (date, teacherId = null) => {
  let records = attendanceRecords.filter(a => a.date === date);
  
  if (teacherId) {
    const teacherStudentIds = students
      .filter(s => s.teacherId === teacherId)
      .map(s => s.id);
    records = records.filter(a => teacherStudentIds.includes(a.studentId));
  }
  
  return records;
};

export const getStudentAttendance = (studentId) => {
  return attendanceRecords.filter(a => a.studentId === studentId);
};

// Reset function (optional - for testing)
export const resetAllData = () => {
  teachers = [...defaultTeachers];
  students = [...defaultStudents];
  attendanceRecords = [...defaultAttendance];
  users = [...defaultUsers];
  saveToStorage('teachers', teachers);
  saveToStorage('students', students);
  saveToStorage('attendanceRecords', attendanceRecords);
  saveToStorage('users', users);
};