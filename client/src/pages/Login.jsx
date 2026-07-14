import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";
import "./login.css";

function Login() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // Backend login will be connected later
    navigate("/dashboard");
  };

  return (
    <div className="login-page">

      <div className="login-left">

        <h1>Hostel Management System</h1>

        <p>
          Manage students, rooms and complaints easily with a
          modern hostel management platform.
        </p>

      </div>

      <div className="login-right">

        <div className="login-card">

          <h2>Welcome Back 👋</h2>

          <p>Please login to continue</p>

          <form onSubmit={handleLogin}>

            <div className="input-box">

              <FaEnvelope className="icon" />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={user.email}
                onChange={handleChange}
                required
              />

            </div>

            <div className="input-box">

              <FaLock className="icon" />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={user.password}
                onChange={handleChange}
                required
              />

            </div>

            <button>

              <FaSignInAlt />

              Login

            </button>

          </form>

          <h4>

            Don't have an account?

            <Link to="/register">

              Register

            </Link>

          </h4>

        </div>

      </div>

    </div>
  );
}

export default Login;