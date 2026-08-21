function About() {
  return (
    <section className="page-container">

      <span className="badge">About Us</span>

      <h1>About StudentHub</h1>

      <p className="page-description">
        StudentHub is a React application created to demonstrate
        React Router DOM and React Hooks.
      </p>

      <div className="content-card">
        <h2>Our Application</h2>

        <p>
          This application demonstrates normal routing, nested
          routing, NavLink, Outlet, useNavigate and useId.
        </p>
      </div>

    </section>
  );
}

export default About;