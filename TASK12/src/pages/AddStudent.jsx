import { useState } from "react";

function AddStudent() {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Student Added:", student);

    alert("Student added successfully!");

    setStudent({
      name: "",
      email: "",
      course: ""
    });
  };

  return (
    <div className="page-card">

      <h2>Add Student</h2>

      <form
        className="student-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Student Email"
          value={student.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={student.course}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Add Student
        </button>

      </form>

    </div>
  );
}

export default AddStudent;