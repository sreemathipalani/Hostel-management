import {
  FaSearch,
  FaBell,
  FaUserCircle
} from "react-icons/fa";

import "./Navbar.css";

function Navbar() {

  const today = new Date();

  const date = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (

    <div className="navbar">

      <div className="navbar-left">

        <h2>Dashboard</h2>

        <p>{date}</p>

      </div>

      <div className="navbar-center">

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search..."
          />

        </div>

      </div>

      <div className="navbar-right">

        <div className="notification">

          <FaBell />

          <span>3</span>

        </div>

        <div className="profile">

          <FaUserCircle className="profile-icon"/>

          <div>

            <h4>Sree</h4>

            <small>Student</small>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Navbar;