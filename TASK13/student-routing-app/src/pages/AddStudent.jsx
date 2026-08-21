import { useId, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";

function AddStudent() {

  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const courseId = useId();

  const { addStudent } = useOutletContext();

  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setStudent({
      ...student,
      [name]: value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    addStudent(student);

    alert("Student added successfully!");

    setStudent({
      name: "",
      email: "",
      phone: "",
      course: "",
    });

    navigate("/students/all");
  };

  return (
    <div className="form-card">

      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>

        {/* Student Name */}
        <div className="form-group">

          <label htmlFor={nameId}>
            Student Name
          </label>

          <input
            id={nameId}
            name="name"
            type="text"
            placeholder="Enter student name"
            value={student.name}
            onChange={handleChange}
            required
          />

        </div>

        {/* Email */}
        <div className="form-group">

          <label htmlFor={emailId}>
            Email
          </label>

          <input
            id={emailId}
            name="email"
            type="email"
            placeholder="Enter email"
            value={student.email}
            onChange={handleChange}
            required
          />

        </div>

        {/* Phone */}
        <div className="form-group">

          <label htmlFor={phoneId}>
            Phone Number
          </label>

          <input
            id={phoneId}
            name="phone"
            type="tel"
            placeholder="Enter phone number"
            value={student.phone}
            onChange={handleChange}
            required
          />

        </div>

        {/* Course */}
        <div className="form-group">

          <label htmlFor={courseId}>
            Course
          </label>

          <select
            id={courseId}
            name="course"
            value={student.course}
            onChange={handleChange}
            required
          >

            <option value="">
              Select Course
            </option>

            <option value="MCA">
              MCA
            </option>

            <option value="BCA">
              BCA
            </option>

            <option value="B.Tech">
              B.Tech
            </option>

            <option value="M.Tech">
              M.Tech
            </option>

          </select>

        </div>

        <button
          type="submit"
          className="primary-button full-width"
        >
          Add Student
        </button>

      </form>

    </div>
  );
}

export default AddStudent;