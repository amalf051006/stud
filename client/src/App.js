
// test update
import './styles/App.css';
import React, { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

function App() {
  const [refresh, setRefresh] = useState(false);

  const refreshList = () => {
    setRefresh(!refresh); // toggle to trigger re-render
  };

  return (
    <div className="container">
      <h1>Student Tracker</h1>
      <StudentForm refreshList={refreshList} />
      <StudentList refresh={refresh} />
    </div>
  );
}

export default App;

