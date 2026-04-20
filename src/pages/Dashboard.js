import { useEffect, useState } from "react";
import api from "../api/axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from "recharts";

import { FaUsers, FaBox, FaShoppingCart } from "react-icons/fa";
import "../styles/Dashboard.css";

function Dashboard() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);

    api.get("/overview")
      .then(res => setData(res.data))
      .catch(() => setError("Failed to load dashboard data"))
      .finally(() => setLoading(false));
  }, []);

  const chartData = [
    { name: "Packages", value: data.packages || 0 },
    { name: "Customers", value: data.customers || 0 },
    { name: "Bookings", value: data.bookings || 0 }
  ];

  const lineData = [
    { name: "Mon", bookings: 3 },
    { name: "Tue", bookings: 5 },
    { name: "Wed", bookings: 2 },
    { name: "Thu", bookings: 8 },
    { name: "Fri", bookings: 6 }
  ];

  const colors = ["#4f46e5", "#22c55e", "#f59e0b"];

  if (loading) return <h2 className="center">Loading dashboard...</h2>;
  if (error) return <h2 className="center error">{error}</h2>;

  return (
    <div>

      <h1 className="title">Dashboard Overview</h1>

      {/* CARDS */}
      <div className="cards">

        <div className="card">
          <FaBox />
          <h3>{data.packages}</h3>
          <p>Packages</p>
        </div>

        <div className="card">
          <FaUsers />
          <h3>{data.customers}</h3>
          <p>Customers</p>
        </div>

        <div className="card">
          <FaShoppingCart />
          <h3>{data.bookings}</h3>
          <p>Bookings</p>
        </div>

      </div>

      {/* CHARTS */}
      <div className="charts">

        {/* PIE CHART */}
        <div className="chart-box">
          <h3>Distribution</h3>
          <PieChart width={350} height={300}>
            <Pie data={chartData} dataKey="value" outerRadius={100} label>
              {chartData.map((_, i) => (
                <Cell key={i} fill={colors[i]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

        {/* LINE CHART */}
        <div className="chart-box">
          <h3>Weekly Bookings</h3>
          <LineChart width={400} height={300} data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="bookings" stroke="#4f46e5" />
          </LineChart>
        </div>

      </div>

      {/* ACTIVITY FEED */}
      <div className="activity">
        <h3>Recent Activity</h3>
        <ul>
          <li>✔ New booking created</li>
          <li>✔ Customer registered</li>
          <li>✔ Package updated</li>
        </ul>
      </div>

    </div>
  );
}

export default Dashboard;