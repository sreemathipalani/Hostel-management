import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./Rooms.css";

import {
  FaBed,
  FaUsers,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

function Rooms() {

  const rooms = [
    {
      id: 101,
      capacity: 4,
      occupied: 3,
      status: "Available",
    },
    {
      id: 102,
      capacity: 4,
      occupied: 4,
      status: "Full",
    },
    {
      id: 103,
      capacity: 2,
      occupied: 1,
      status: "Available",
    },
    {
      id: 104,
      capacity: 3,
      occupied: 3,
      status: "Full",
    },
    {
      id: 105,
      capacity: 4,
      occupied: 2,
      status: "Available",
    },
    {
      id: 106,
      capacity: 2,
      occupied: 2,
      status: "Full",
    },
  ];

  return (

    <div className="rooms-page">

      <Sidebar />

      <div className="rooms-content">

        <Navbar />

        <div className="rooms-header">

          <div>

            <h1>Room Management</h1>

            <p>Monitor hostel room availability</p>

          </div>

        </div>

        <div className="room-grid">

          {rooms.map((room) => (

            <div className="room-card" key={room.id}>

              <div className="room-top">

                <FaBed className="bed-icon" />

                <h2>Room {room.id}</h2>

              </div>

              <div className="room-info">

                <p>

                  <FaUsers />

                  Capacity :
                  <strong>{room.capacity}</strong>

                </p>

                <p>

                  <FaUsers />

                  Occupied :
                  <strong>{room.occupied}</strong>

                </p>

              </div>

              <div className="room-status">

                {

                  room.status === "Available"

                  ?

                  <span className="available">

                    <FaCheckCircle />

                    Available

                  </span>

                  :

                  <span className="full">

                    <FaTimesCircle />

                    Full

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

export default Rooms;