import React, { useState } from 'react';
import './StudentManager.css';

const StudentManager = () => {

  // Initial students array with 5 objects
  const initialStudents = [
    { id: 1, name: 'Ravi Kumar',   course: 'React JS' },
    { id: 2, name: 'Priya Sharma', course: 'Spring Boot' },
    { id: 3, name: 'Arjun Mehta',  course: 'Python' },
    { id: 4, name: 'Sneha Reddy',  course: 'Data Science' },
    { id: 5, name: 'Kiran Babu',   course: 'Java Full Stack' },
  ];

  // useState for students array
  const [students, setStudents] = useState(initialStudents);

  // useState for newStudent object
  const [newStudent, setNewStudent] = useState({ id: '', name: '', course: '' });

  // Handle input changes — updates newStudent object
  const handleChange = (e) => {
    setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
  };

  // Add student to the array
  const handleAdd = () => {
    if (!newStudent.id || !newStudent.name || !newStudent.course) {
      alert('Please fill all fields!');
      return;
    }
    setStudents([...students, newStudent]);
    setNewStudent({ id: '', name: '', course: '' }); // clear inputs
  };

  // Delete student by id
  const handleDelete = (id) => {
    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
  };

  return (
    <div className="container">
      <h2>🎓 Student Manager</h2>

      {/* Input Section */}
      <div className="input-section">
        <input
          type="text"
          name="id"
          placeholder="Enter ID"
          value={newStudent.id}
          onChange={handleChange}
        />
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={newStudent.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="course"
          placeholder="Enter Course"
          value={newStudent.course}
          onChange={handleChange}
        />
        <button className="add-btn" onClick={handleAdd}>
          ➕ Add Student
        </button>
      </div>

      {/* Student List */}
      {students.length === 0 ? (
        <p className="empty-msg">No students available</p>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={index}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(student.id)}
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
  );
};

export default StudentManager;