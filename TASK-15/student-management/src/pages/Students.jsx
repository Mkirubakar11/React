import { useSearchParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function Students() {
  const {
    data: students,
    loading,
    error
  } = useFetch("https://jsonplaceholder.typicode.com/users");

  const [searchParams, setSearchParams] = useSearchParams();

  const searchName = searchParams.get("name") || "";

  const handleSearch = (event) => {
    const value = event.target.value;

    if (value) {
      setSearchParams({ name: value });
    } else {
      setSearchParams({});
    }
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchName.toLowerCase())
  );

  if (loading) {
    return (
      <section>
        <h1 className="page-title">Students</h1>
        <p className="page-subtitle">Loading students...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <h1 className="page-title">Students</h1>
        <p className="page-subtitle">{error}</p>
      </section>
    );
  }

  return (
    <section>
      <h1 className="page-title">Students</h1>

      <p className="page-subtitle">
        Explore student information fetched from the API.
      </p>

      <input
        type="text"
        placeholder="Search Student..."
        value={searchName}
        onChange={handleSearch}
        className="search-box"
      />

      {filteredStudents.length === 0 ? (
        <p className="no-results">No students found.</p>
      ) : (
        <div className="student-grid">
          {filteredStudents.map((student) => (
            <div className="student-card" key={student.id}>
              <h3>
                {student.name}
              </h3>

              <p>
                <strong>Email:</strong> {student.email}
              </p>

              <p>
                <strong>Phone:</strong> {student.phone}
              </p>

              <p>
                <strong>City:</strong> {student.address.city}
              </p>

              <p>
                <strong>Company:</strong> {student.company.name}
              </p>

              <Link to={`/students/${student.id}`} className="btn">
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Students;