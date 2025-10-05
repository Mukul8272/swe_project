// frontend/src/components/CourseList.js
import React, { useEffect, useState } from "react";

const CourseList = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then((res) => res.json())
      .then(setCourses);
  }, []);

  return (
    <div>
      <h2>Courses</h2>
      <ul>
        {courses.map((c) => (
          <li key={c._id}>
            {c.title} - Teacher: {c.teacher?.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CourseList;
