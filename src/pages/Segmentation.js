import { useEffect, useState } from "react";
import { apiFetch } from "../api";
import "../styles/global.css";

function Segmentation() {
  const [data, setData] = useState([]);

  useEffect(() => {
    apiFetch("/clusters")
      .then(res => res.json())
      .then(data => {
        setData(Array.isArray(data) ? data : []);
      });
  }, []);

  return (
    <div className="page">
      <h2>Customer Segments</h2>

      {data.map((item,i)=>(
        <div className="card" key={i}>
          Price: {item.price} | Popularity: {item.popularity} | Cluster: {item.cluster}
        </div>
      ))}
    </div>
  );
}

export default Segmentation;