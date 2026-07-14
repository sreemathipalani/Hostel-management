import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./Complaints.css";

import {
  FaExclamationCircle,
  FaCheckCircle,
  FaClock,
  FaUserGraduate,
  FaBed,
} from "react-icons/fa";

function Complaints() {

  const complaints = [

    {
      id: 1,
      student: "Sree",
      room: "101",
      issue: "Water Leakage",
      status: "Pending",
      date: "17 Jun 2026",
    },

    {
      id: 2,
      student: "Priya",
      room: "103",
      issue: "Fan Not Working",
      status: "Resolved",
      date: "16 Jun 2026",
    },

    {
      id: 3,
      student: "Rahul",
      room: "205",
      issue: "WiFi Problem",
      status: "In Progress",
      date: "15 Jun 2026",
    },

    {
      id: 4,
      student: "Arun",
      room: "109",
      issue: "Light Not Working",
      status: "Pending",
      date: "14 Jun 2026",
    },

  ];

  return (

    <div className="complaints-page">

      <Sidebar />

      <div className="complaints-content">

        <Navbar />

        <div className="complaints-header">

          <h1>Complaint Management</h1>

          <p>Track and manage hostel complaints</p>

        </div>

        <div className="complaints-grid">

          {complaints.map((item) => (

            <div className="complaint-card" key={item.id}>

              <div className="complaint-top">

                <FaExclamationCircle className="issue-icon" />

                <h2>{item.issue}</h2>

              </div>

              <div className="complaint-body">

                <p>

                  <FaUserGraduate />

                  Student

                  <span>{item.student}</span>

                </p>

                <p>

                  <FaBed />

                  Room

                  <span>{item.room}</span>

                </p>

                <p>

                  <FaClock />

                  Date

                  <span>{item.date}</span>

                </p>

              </div>

              <div className="complaint-status">

                {

                  item.status === "Resolved"

                  ?

                  <span className="resolved">

                    <FaCheckCircle />

                    Resolved

                  </span>

                  :

                  item.status === "Pending"

                  ?

                  <span className="pending">

                    <FaClock />

                    Pending

                  </span>

                  :

                  <span className="progress">

                    <FaClock />

                    In Progress

                  </span>

                }

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}

export default Complaints;