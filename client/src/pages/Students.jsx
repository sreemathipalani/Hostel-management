import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./Students.css";

import {
  FaSearch,
  FaUserPlus,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function Students() {
  const [search, setSearch] = useState("");

  const students = [
    {
      id: 1,
      name: "Sree",
      email: "sree@gmail.com",
      department: "CSE",
      year: "IV",
      room: "101",
    },
    {
      id: 2,
      name: "Priya",
      email: "priya@gmail.com",
      department: "IT",
      year: "III",
      room: "103",
    },
    {
      id: 3,
      name: "Rahul",
      email: "rahul@gmail.com",
      department: "ECE",
      year: "II",
      room: "205",
    },
    {
      id: 4,
      name: "Arun",
      email: "arun@gmail.com",
      department: "EEE",
      year: "I",
      room: "109",
    },
  ];

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="students-page">

      <Sidebar />

      <div className="students-content">

        <Navbar />

        <div className="students-header">

          <div>

            <h1>Students Management</h1>

            <p>Manage all hostel students</p>

          </div>

          <button className="add-btn">

            <FaUserPlus />

            Add Student

          </button>

        </div>

        <div className="search-container">

          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search Student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <div className="table-container">

          <table>

            <thead>

              <tr>

                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Year</th>
                <th>Room</th>
                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {filteredStudents.map((student) => (

                <tr key={student.id}>

                  <td>{student.id}</td>

                  <td>{student.name}</td>

                  <td>{student.email}</td>

                  <td>{student.department}</td>

                  <td>{student.year}</td>

                  <td>{student.room}</td>

                  <td>

                    <button className="edit">

                      <FaEdit />

                    </button>

                    <button className="delete">

                      <FaTrash />

                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Students;