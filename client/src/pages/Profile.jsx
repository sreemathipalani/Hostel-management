import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./Profile.css";

import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaGraduationCap,
  FaBuilding,
  FaBed,
  FaCalendarAlt,
  FaEdit,
} from "react-icons/fa";

function Profile() {

  const student = {
    name: "Sree",
    email: "sree@gmail.com",
    phone: "9876543210",
    department: "Computer Science Engineering",
    year: "IV Year",
    room: "Room 101",
    joined: "03 June 2026",
  };

  return (

    <div className="profile-page">

      <Sidebar />

      <div className="profile-content">

        <Navbar />

        <div className="profile-card">

          <div className="profile-top">

            <FaUserCircle className="profile-image" />

            <h2>{student.name}</h2>

            <p>Hostel Student</p>

          </div>

          <div className="profile-details">

            <div className="detail-box">

              <FaEnvelope />

              <div>

                <h4>Email</h4>

                <p>{student.email}</p>

              </div>

            </div>

            <div className="detail-box">

              <FaPhone />

              <div>

                <h4>Phone</h4>

                <p>{student.phone}</p>

              </div>

            </div>

            <div className="detail-box">

              <FaGraduationCap />

              <div>

                <h4>Department</h4>

                <p>{student.department}</p>

              </div>

            </div>

            <div className="detail-box">

              <FaBuilding />

              <div>

                <h4>Year</h4>

                <p>{student.year}</p>

              </div>

            </div>

            <div className="detail-box">

              <FaBed />

              <div>

                <h4>Room</h4>

                <p>{student.room}</p>

              </div>

            </div>

            <div className="detail-box">

              <FaCalendarAlt />

              <div>

                <h4>Joined</h4>

                <p>{student.joined}</p>

              </div>

            </div>

          </div>

          <button className="edit-profile">

            <FaEdit />

            Edit Profile

          </button>

        </div>

      </div>

    </div>

  );

}

export default Profile;