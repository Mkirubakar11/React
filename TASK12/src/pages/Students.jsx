import { Link, Outlet } from "react-router-dom";

function Students() {
  return (
    <section className="students-container">

      <div className="students-header">

        <div>
          <p className="small-title">
            STUDENT MANAGEMENT
          </p>

          <h1>Students</h1>

          <p>
            Manage all student-related information
            from one place.
          </p>
        </div>

      </div>

      {/* Student Navigation */}

      <div className="student-nav">

        <Link to="/students">
          All Students
        </Link>

        <Link to="/students/add">
          Add Student
        </Link>

        <Link to="/students/details">
          Student Details
        </Link>

      </div>

      {/* Child routes appear here */}

      <div className="student-content">

        <Outlet />

      </div>

    </section>
  );
}

export default Students;