import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log({
      email,
      password,
    });

    // Temporary frontend login
    login({
      email,
    });

    navigate("/");
  };

  return (
    <div className="auth-page">

      <div className="auth-brand">
        <div className="brand-logo">
          AI Job Finder
        </div>

        <h1>
          Find the job that
          <span> fits you.</span>
        </h1>

        <p>
          Discover opportunities based on your education,
          skills, experience and career goals.
        </p>
      </div>

      <div className="auth-card">

        <div className="auth-heading">
          <h2>Welcome Back</h2>

          <p>
            Login to continue finding your dream job.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
            />
          </div>

          <button
            type="submit"
            className="auth-button"
          >
            Login
          </button>

        </form>

        <div className="auth-switch">
          Don't have an account?

          <Link to="/register">
            Create Account
          </Link>
        </div>

      </div>

    </div>
  );
}

export default Login;