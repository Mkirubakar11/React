import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (email && password) {
      alert("Login Successful!");

      // Programmatic navigation
      navigate("/");
    }
  };

  const goToStudents = () => {
    navigate("/students");
  };

  return (
    <section className="login-container">

      <div className="login-card">

        <span className="badge">
          Welcome Back
        </span>

        <h1>Login</h1>

        <p className="page-description">
          Login to your StudentHub account.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <label>Email</label>

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              required
            />

          </div>

          <div className="form-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
            />

          </div>

          <button
            type="submit"
            className="primary-button full-width"
          >
            Login
          </button>

        </form>

        <button
          onClick={goToStudents}
          className="secondary-button full-width"
        >
          Go to Students
        </button>

      </div>

    </section>
  );
}

export default Login;