import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import {
  FaUsers,
  FaBed,
  FaClipboardList,
  FaMoneyBillWave,
  FaUserPlus,
  FaPlusCircle,
  FaClipboardCheck,
  FaArrowRight,
} from "react-icons/fa";

import "./Dashboard.css";

function Dashboard() {

  return (

    <div className="dashboard">

      <Sidebar />

      <div className="dashboard-main">

        <Navbar />

        {/* Welcome */}

        <div className="welcome-card">

          <div>

            <h1>Welcome Back 👋</h1>

            <p>

              Hostel Management System helps you manage
              students, rooms and complaints efficiently.

            </p>

          </div>

        </div>

        {/* Statistics */}

        <div className="stats">

          <div className="stat-card">

            <FaUsers className="stat-icon blue" />

            <h2>120</h2>

            <p>Total Students</p>

          </div>

          <div className="stat-card">

            <FaBed className="stat-icon green" />

            <h2>50</h2>

            <p>Total Rooms</p>

          </div>

          <div className="stat-card">

            <FaClipboardList className="stat-icon orange" />

            <h2>08</h2>

            <p>Complaints</p>

          </div>

          <div className="stat-card">

            <FaMoneyBillWave className="stat-icon red" />

            <h2>₹1.5L</h2>

            <p>Fees Collected</p>

          </div>

        </div>

        {/* Bottom Section */}

        <div className="dashboard-grid">

          {/* Quick Actions */}

          <div className="quick-actions">

            <h2>Quick Actions</h2>

            <button>

              <FaUserPlus />

              Add Student

            </button>

            <button>

              <FaPlusCircle />

              Add Room

            </button>

            <button>

              <FaClipboardCheck />

              View Complaints

            </button>

          </div>

          {/* Recent Activities */}

          <div className="activities">

            <h2>Recent Activities</h2>

            <ul>

              <li>

                Student Registration Completed

                <FaArrowRight />

              </li>

              <li>

                Room 103 Allocated

                <FaArrowRight />

              </li>

              <li>

                Complaint Submitted

                <FaArrowRight />

              </li>

              <li>

                Fee Payment Updated

                <FaArrowRight />

              </li>

            </ul>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;