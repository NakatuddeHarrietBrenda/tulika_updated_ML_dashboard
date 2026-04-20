import { useEffect, useState } from "react";
import { apiFetch } from "../api";
import "../styles/global.css";

function Segmentation() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const clusterName = {
    0: "Budget Travelers",
    1: "Luxury Clients",
    2: "Frequent Travelers"
  };

  useEffect(() => {
    apiFetch("/clusters")
      .then(res => res.json())
      .then(data => setData(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading segments...</p>;

  return (
    <div className="page">
      <h2>Customer Segments</h2>

      {data.length === 0 && <p>No segments found</p>}

      {data.map((item,i)=>(
        <div className="card" key={i}>
          <h4>{clusterName[item.cluster] || "Unknown"}</h4>
          <p>Price: {item.price}</p>
          <p>Popularity: {item.popularity}</p>
        </div>
      ))}
    </div>
  );
}

export default Segmentation;