function Child(props) {
  return (
    <div className="user-card">
      <h2>{props.name}</h2>

      <p><strong>Age:</strong> {props.age}</p>
      <p><strong>City:</strong> {props.city}</p>
      <p><strong>Mobile:</strong> {props.mobile}</p>
      <p><strong>Email:</strong> {props.email}</p>
      <p><strong>Occupation:</strong> {props.occupation}</p>
      <p><strong>Address:</strong> {props.address}</p>
    </div>
  );
}

export default Child;