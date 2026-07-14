import {
  FaUsers,
  FaBed,
  FaClipboardList,
  FaMoneyBillWave,
} from "react-icons/fa";

function DashboardCards() {
  return (
    <div className="row mt-4">

      <div className="col-md-3">

        <div className="dash-card bg-primary">

          <FaUsers className="card-icon" />

          <h2>120</h2>

          <p>Total Students</p>

        </div>

      </div>

      <div className="col-md-3">

        <div className="dash-card bg-success">

          <FaBed className="card-icon" />

          <h2>50</h2>

          <p>Total Rooms</p>

        </div>

      </div>

      <div className="col-md-3">

        <div className="dash-card bg-warning">

          <FaClipboardList className="card-icon" />

          <h2>8</h2>

          <p>Complaints</p>

        </div>

      </div>

      <div className="col-md-3">

        <div className="dash-card bg-danger">

          <FaMoneyBillWave className="card-icon" />

          <h2>₹1.2L</h2>

          <p>Fees Collected</p>

        </div>

      </div>

    </div>
  );
}

export default DashboardCards;