import Child from "./components/Child";

function App() {
  const user1 = {
    name: "Kirubakar",
    age: 23,
    city: "Chennai",
    mobile: "9876543210",
    email: "kirubakar@gmail.com",
    occupation: "Full Stack Developer",
    address: "Chennai, Tamil Nadu"
  };

  const user2 = {
    name: "Arun",
    age: 25,
    city: "Madurai",
    mobile: "9876543211",
    email: "arun@gmail.com",
    occupation: "Software Developer",
    address: "Madurai, Tamil Nadu"
  };

  const user3 = {
    name: "Rahul",
    age: 24,
    city: "Coimbatore",
    mobile: "9876543212",
    email: "rahul@gmail.com",
    occupation: "UI/UX Designer",
    address: "Coimbatore, Tamil Nadu"
  };

  const user4 = {
    name: "Vignesh",
    age: 27,
    city: "Trichy",
    mobile: "9876543213",
    email: "vignesh@gmail.com",
    occupation: "Backend Developer",
    address: "Trichy, Tamil Nadu"
  };

  const user5 = {
    name: "Sanjay",
    age: 26,
    city: "Salem",
    mobile: "9876543214",
    email: "sanjay@gmail.com",
    occupation: "Frontend Developer",
    address: "Salem, Tamil Nadu"
  };


  return (
    <div>
      <h1>User Details</h1>

      <div className="user-container">

        <Child
          name={user1.name}
          age={user1.age}
          city={user1.city}
          mobile={user1.mobile}
          email={user1.email}
          occupation={user1.occupation}
          address={user1.address}
        />

        <Child
          name={user2.name}
          age={user2.age}
          city={user2.city}
          mobile={user2.mobile}
          email={user2.email}
          occupation={user2.occupation}
          address={user2.address}
        />

        <Child
          name={user3.name}
          age={user3.age}
          city={user3.city}
          mobile={user3.mobile}
          email={user3.email}
          occupation={user3.occupation}
          address={user3.address}
        />

        <Child
          name={user4.name}
          age={user4.age}
          city={user4.city}
          mobile={user4.mobile}
          email={user4.email}
          occupation={user4.occupation}
          address={user4.address}
        />

        <Child
          name={user5.name}
          age={user5.age}
          city={user5.city}
          mobile={user5.mobile}
          email={user5.email}
          occupation={user5.occupation}
          address={user5.address}
        />

      </div>
    </div>
  );
}

export default App;