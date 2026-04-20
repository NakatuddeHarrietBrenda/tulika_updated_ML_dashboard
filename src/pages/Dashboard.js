import { useEffect, useState } from "react";
import api from "../api/axios";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { FaUsers, FaBox, FaShoppingCart } from "react-icons/fa";
import "../styles/Dashboard.css";

function Dashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    api.get("/overview")
      .then(res => setData(res.data));
  }, []);

  const chartData = [
    { name: "Packages", value: data.packages || 0 },
    { name: "Customers", value: data.customers || 0 },
    { name: "Bookings", value: data.bookings || 0 }
  ];

  const colors = ["#4f46e5", "#22c55e", "#f59e0b"];

  return (
    <div>

      <h1 className="title">Dashboard</h1>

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

      <div className="chart">
        <PieChart width={400} height={300}>
          <Pie data={chartData} dataKey="value" outerRadius={100} label>
            {chartData.map((_, i) => (
              <Cell key={i} fill={colors[i]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

    </div>
  );
}

export default Dashboard;