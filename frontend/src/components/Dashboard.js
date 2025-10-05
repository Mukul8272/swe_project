// frontend/src/components/Dashboard.js
import React, { useContext } from "react";
import AuthContext from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <p>Please login to view dashboard</p>;
  }

  return (
    <div>
      <h2>Welcome, {user.name}!</h2>
      <p>Your Role: {user.role}</p>
      {user.role === "admin" && <p>Admin functionalities will be here.</p>}
      {user.role === "teacher" && <p>Teacher functionalities will be here.</p>}
      {user.role === "student" && <p>Student functionalities will be here.</p>}
    </div>
  );
};

export default Dashboard;
