// frontend/src/components/AssessmentList.js
import React, { useEffect, useState } from "react";

const AssessmentList = ({ courseId }) => {
  const [assessments, setAssessments] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/assessments/course/${courseId}`)
      .then((res) => res.json())
      .then(setAssessments);
  }, [courseId]);

  return (
    <div>
      <h3>Assessments</h3>
      <ul>
        {assessments.map((a) => (
          <li key={a._id}>{a.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default AssessmentList;
