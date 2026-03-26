import React from 'react'
import "./StudentCard.css"

function StudentCard({student}) {
  return (
    <div className="card">
        <h2>{student.name}</h2>
        <p>Course: {student.course}</p>

        <p className={student.isActive ? "active" : "inactive"}>
            {student.isActive ? "Active" : "Inactive"}
        </p>
    </div>
  );
};
export default StudentCard;