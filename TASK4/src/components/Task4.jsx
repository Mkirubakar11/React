import { useState } from "react";
import "./Task4.css";

function Task4() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const employees = [
    {
      name: "Rahul",
      age: 24,
      city: "Chennai",
      email: "rahul@gmail.com",
      occupation: "Frontend Developer",
    },
    {
      name: "Priya",
      age: 22,
      city: "Madurai",
      email: "priya@gmail.com",
      occupation: "UI Designer",
    },
    {
      name: "Karthik",
      age: 27,
      city: "Coimbatore",
      email: "karthik@gmail.com",
      occupation: "Backend Developer",
    },
    {
      name: "Sneha",
      age: 25,
      city: "Trichy",
      email: "sneha@gmail.com",
      occupation: "QA Engineer",
    },
    {
      name: "Arun",
      age: 28,
      city: "Salem",
      email: "arun@gmail.com",
      occupation: "Full Stack Developer",
    },
    {
      name: "Akil",
      age: 28,
      city: "Thirupathi",
      email: "akil@gmail.com",
      occupation: "Full Stack Developer",
    },
  ];

  return (
    <div className="container">
      <h1>Task 4 - useState, Conditional Rendering & List Rendering</h1>

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>

      {isLoggedIn ? (
        <h2 className="online">Welcome Back!</h2>
      ) : (
        <h2 className="offline">Please Login</h2>
      )}

      <div className="card-container">
        {employees.map((employee, index) => (
          <div className="card" key={index}>
            <h3>{employee.name}</h3>
            <p><strong>Age:</strong> {employee.age}</p>
            <p><strong>City:</strong> {employee.city}</p>
            <p><strong>Email:</strong> {employee.email}</p>
            <p><strong>Occupation:</strong> {employee.occupation}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Task4;