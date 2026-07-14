import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUserGraduate,
  FaBed,
  FaClipboardList,
  FaUserCircle,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import "./Sidebar.css";

function Sidebar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("student");

    navigate("/");

  };

  return (

    <div className="sidebar">

      <div className="sidebar-top">

        <h2>🏠 HostelMS</h2>

        <p>Management System</p>

      </div>

      <div className="sidebar-menu">

        <NavLink to="/dashboard">
          <FaHome />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/students">
          <FaUserGraduate />
          <span>Students</span>
        </NavLink>

        <NavLink to="/rooms">
          <FaBed />
          <span>Rooms</span>
        </NavLink>

        <NavLink to="/complaints">
          <FaClipboardList />
          <span>Complaints</span>
        </NavLink>

        <NavLink to="/profile">
          <FaUserCircle />
          <span>Profile</span>
        </NavLink>

        <NavLink to="/settings">
          <FaCog />
          <span>Settings</span>
        </NavLink>

      </div>

      <div className="sidebar-bottom">

        <button onClick={logout}>

          <FaSignOutAlt />

          Logout

        </button>

      </div>

    </div>

  );

}

export default Sidebar;