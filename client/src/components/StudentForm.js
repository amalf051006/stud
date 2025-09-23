import React, { useState } from 'react';
import axios from 'axios';

function StudentForm({ refreshList }) {
  const [rollNo, setRollNo] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [course, setCourse] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload
    try {
      await axios.post('http://127.0.0.1:8000/api/students/', {
        roll_no: rollNo,
        first_name: firstName,
        last_name: lastName,
        course: course
      });
      setRollNo('');
      setFirstName('');
      setLastName('');
      setCourse('');
      refreshList(); // Refresh student table
    } catch (error) {
      console.error('Error adding student:', error);
      alert('Failed to add student. Make sure backend is running.');
    }
  };

  return (
    <div>
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Roll No" value={rollNo} onChange={e => setRollNo(e.target.value)} required />
        <input placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} required />
        <input placeholder="Last Name" value={lastName} onChange={e => setLastName(e.target.value)} required />
        <input placeholder="Course" value={course} onChange={e => setCourse(e.target.value)} required />
        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}

export default StudentForm;
