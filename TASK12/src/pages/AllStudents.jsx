function AllStudents() {

  const students = [
    {
      id: 1,
      name: "Kirubakar M ",
      course: "MCA",
      email: "arun@gmail.com"
    },
    {
      id: 2,
      name: "Vaishnavi",
      course: "BCA",
      email: "vaishnavi@gmail.com"
    },
    {
      id: 3,
      name: "Kavi Balan",
      course: "B.Sc Computer Science",
      email: "kavi@gmail.com"
    }
  ];

  return (
    <div>

      <h2>All Students</h2>

      <div className="student-grid">

        {students.map((student) => (

          <div className="student-card" key={student.id}>

            <div className="student-avatar">
              {student.name.charAt(0)}
            </div>

            <h3>{student.name}</h3>

            <p>{student.course}</p>

            <small>{student.email}</small>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AllStudents;