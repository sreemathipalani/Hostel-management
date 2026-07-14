import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./Settings.css";

import {
  FaUserCog,
  FaBell,
  FaLock,
  FaMoon,
  FaSave,
} from "react-icons/fa";

function Settings() {

  return (

    <div className="settings-page">

      <Sidebar />

      <div className="settings-content">

        <Navbar />

        <div className="settings-header">

          <h1>Settings</h1>

          <p>Manage your account preferences</p>

        </div>

        <div className="settings-container">

          <div className="setting-card">

            <FaUserCog className="setting-icon" />

            <div>

              <h3>Account Settings</h3>

              <p>Update your personal information.</p>

            </div>

            <button>Edit</button>

          </div>

          <div className="setting-card">

            <FaBell className="setting-icon" />

            <div>

              <h3>Notifications</h3>

              <p>Enable or disable notifications.</p>

            </div>

            <label className="switch">

              <input type="checkbox" defaultChecked />

              <span className="slider"></span>

            </label>

          </div>

          <div className="setting-card">

            <FaLock className="setting-icon" />

            <div>

              <h3>Change Password</h3>

              <p>Update your account password.</p>

            </div>

            <button>Change</button>

          </div>

          <div className="setting-card">

            <FaMoon className="setting-icon" />

            <div>

              <h3>Dark Mode</h3>

              <p>Coming Soon...</p>

            </div>

            <label className="switch">

              <input type="checkbox" />

              <span className="slider"></span>

            </label>

          </div>

        </div>

        <button className="save-btn">

          <FaSave />

          Save Changes

        </button>

      </div>

    </div>

  );

}

export default Settings;