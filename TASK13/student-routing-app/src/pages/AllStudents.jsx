import { useOutletContext } from "react-router-dom";

function AllStudents() {

  const { students } = useOutletContext();

  return (
    <div className="student-card">

      <div className="section-title">
        <div>
          <h2>All Students</h2>
          <p>
            Total Students: {students.length}
          </p>
        </div>
      </div>

      <div className="table-container">

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course</th>
            </tr>
          </thead>

          <tbody>

            {students.map((student) => (
              <tr key={student.id}>

                <td>{student.id}</td>

                <td>
                  {student.name}
                </td>

                <td>
                  {student.email}
                </td>

                <td>
                  {student.phone}
                </td>

                <td>
                  {student.course}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AllStudents;