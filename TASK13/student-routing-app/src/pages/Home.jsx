import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="badge">
          React Router Application
        </span>

        <h1>
          Welcome to <span>StudentHub</span>
        </h1>

        <p>
          A modern React application demonstrating routing,
          navigation, nested routes and React hooks.
        </p>

        <div className="hero-buttons">

          <Link to="/students" className="primary-button">
            Explore Students
          </Link>

          <Link to="/about" className="secondary-button">
            Learn More
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Home;