import { useState } from "react";
import { apiFetch } from "../api";
import "../styles/global.css";

function Recommend() {
  const [budget, setBudget] = useState("");
  const [category, setCategory] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const get = async () => {
    setLoading(true);

    const res = await apiFetch("/recommend", {
      method: "POST",
      body: JSON.stringify({ budget, category })
    });

    const data = await res.json();
    setResults(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  return (
    <div className="page">
      <h2>Tulika Travels Recommendations</h2>

      <div className="form">
        <input placeholder="Budget" onChange={(e)=>setBudget(e.target.value)} />

        <select onChange={(e)=>setCategory(e.target.value)}>
          <option value="">Select Category</option>
          <option value="Safari">Safari</option>
          <option value="Beach">Beach</option>
          <option value="City">City</option>
        </select>

        <button onClick={get}>Get Recommendations</button>
      </div>

      {loading && <p>Loading recommendations...</p>}

      {!loading && results.length === 0 && (
        <p>No recommendations found</p>
      )}

      {results.map((r,i)=>(
        <div className="card" key={i}>
          <h4>{r.destination}</h4>
          <p>Price: {r.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Recommend;