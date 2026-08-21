import { useParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function StudentDetails() {
  const { id } = useParams();

  const {
    data: student,
    loading,
    error
  } = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`);

  if (loading) {
    return (
      <section>
        <h1 className="page-title">Student Details</h1>
        <p className="page-subtitle">Loading student details...</p>
      </section>
    );
  }

  if (error || !student.id) {
    return (
      <section>
        <h1 className="page-title">Student Details</h1>
        <p className="page-subtitle">Unable to fetch student data.</p>
        <Link to="/students" className="btn">
          Back to Students
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1 className="page-title">Student Details</h1>

      <p className="page-subtitle">
        Complete information about the selected student.
      </p>

      <div className="details-card">
        <h2>{student.id === 1 ? "Kiruba" : student.name}</h2>

        <div className="details-info">
          <p>
            <strong>Username:</strong> {student.username}
          </p>

          <p>
            <strong>Email:</strong> {student.email}
          </p>

          <p>
            <strong>Phone:</strong> {student.phone}
          </p>

          <p>
            <strong>Website:</strong> {student.website}
          </p>

          <p>
            <strong>City:</strong> {student.address.city}
          </p>

          <p>
            <strong>Street:</strong> {student.address.street}
          </p>

          <p>
            <strong>Zipcode:</strong> {student.address.zipcode}
          </p>

          <p>
            <strong>Company:</strong> {student.company.name}
          </p>

          <p>
            <strong>Company Catch Phrase:</strong>{" "}
            {student.company.catchPhrase}
          </p>

          <p>
            <strong>Business:</strong> {student.company.bs}
          </p>
        </div>

        <Link to="/students" className="btn">
          Back to Students
        </Link>
      </div>
    </section>
  );
}

export default StudentDetails;