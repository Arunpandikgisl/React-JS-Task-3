import React from 'react'
import StudentCard from './StudentCard';
import "./App.css";
function App() {
const students=[
   {id:1 , name: "Arun", course:"React",isActive: true},
   {id:2 , name: "Priya", course:"Node",isActive: false},
   {id:3 , name: "Kumar", course:"MongoDB",isActive: true},
   {id:4 , name: "Kevin", course:"Full Stack",isActive: false},
   {id:5 , name: "Ashok", course:"JavaScript",isActive: true}
];
return (
  <div className="app">
    <h1>Student List</h1>
    
    {students.map((student)=>(
      <StudentCard key={student.id} student={student}/>
    ))}
  </div>
);
};
export default App;