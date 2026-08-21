import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found">

      <div className="error-number">
        404
      </div>

      <h1>Page Not Found</h1>

      <p>
        The page you are looking for does not exist.
      </p>

      <Link to="/" className="primary-btn">
        Go Back Home
      </Link>

    </section>
  );
}

export default NotFound;