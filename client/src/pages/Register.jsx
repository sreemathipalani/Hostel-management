import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaBuilding,
  FaGraduationCap,
  FaUserPlus,
} from "react-icons/fa";

import API from "../services/api";
import "./Register.css";

function Register() {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
    year: "",
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {

      const res = await API.post("/users/register", student);

      alert(res.data.message);

      setStudent({
        name: "",
        email: "",
        password: "",
        department: "",
        year: "",
      });

    } catch (err) {

      alert("Registration Failed");

      console.log(err);

    }
  };

  return (

    <div className="register-page">

      <div className="register-left">

        <h1>Join Hostel Management</h1>

        <p>

          Register yourself and access hostel services,
          room details, complaints, profile and much more.

        </p>

      </div>

      <div className="register-right">

        <div className="register-card">

          <h2>Create Account</h2>

          <p>Student Registration</p>

          <form onSubmit={handleRegister}>

            <div className="input-box">

              <FaUser className="icon"/>

              <input
                type="text"
                placeholder="Full Name"
                name="name"
                value={student.name}
                onChange={handleChange}
                required
              />

            </div>

            <div className="input-box">

              <FaEnvelope className="icon"/>

              <input
                type="email"
                placeholder="Email Address"
                name="email"
                value={student.email}
                onChange={handleChange}
                required
              />

            </div>

            <div className="input-box">

              <FaLock className="icon"/>

              <input
                type="password"
                placeholder="Password"
                name="password"
                value={student.password}
                onChange={handleChange}
                required
              />

            </div>

            <div className="input-box">

              <FaBuilding className="icon"/>

              <input
                type="text"
                placeholder="Department"
                name="department"
                value={student.department}
                onChange={handleChange}
                required
              />

            </div>

            <div className="input-box">

              <FaGraduationCap className="icon"/>

              <input
                type="number"
                placeholder="Year"
                name="year"
                value={student.year}
                onChange={handleChange}
                required
              />

            </div>

            <button>

              <FaUserPlus />

              Register

            </button>

          </form>

          <h4>

            Already have an account?

            <Link to="/"> Login</Link>

          </h4>

        </div>

      </div>

    </div>

  );

}

export default Register;