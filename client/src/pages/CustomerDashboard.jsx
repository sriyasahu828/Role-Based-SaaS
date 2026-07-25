import { Link } from "react-router-dom";

function CustomerDashboard() {
  return (
    <div className="container">
      <div className="card">
        <h1>Customer Dashboard</h1>

        <h3>Welcome 👋</h3>

        <br />

        <Link to="/plans">
          <button>View Plans</button>
        </Link>

        <Link to="/subscription">
          <button style={{ marginLeft: "15px" }}>
            My Subscription
          </button>
        </Link>
      </div>
    </div>
  );
}

export default CustomerDashboard;