import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

function Students() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "vadivel",
      email: "vadivel@gmail.com",
      phone: "9876543210",
      course: "MCA",
    },
    {
      id: 2,
      name: "roshan",
      email: "roshan@gmail.com",
      phone: "9876543211",
      course: "BCA",
    },
  ]);

  const addStudent = (newStudent) => {
    setStudents((previousStudents) => [
      ...previousStudents,
      {
        ...newStudent,
        id: previousStudents.length + 1,
      },
    ]);
  };

  return (
    <section className="page-container">

      <span className="badge">
        Student Management
      </span>

      <h1>Students</h1>

      <p className="page-description">
        Manage all students and add new students.
      </p>

      <div className="student-tabs">

        <NavLink
          to="/students/all"
          className={({ isActive }) =>
            isActive
              ? "student-tab active"
              : "student-tab"
          }
        >
          All Students
        </NavLink>

        <NavLink
          to="/students/add"
          className={({ isActive }) =>
            isActive
              ? "student-tab active"
              : "student-tab"
          }
        >
          Add Student
        </NavLink>

      </div>

      <Outlet
        context={{
          students,
          addStudent,
        }}
      />

    </section>
  );
}

export default Students;