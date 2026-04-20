import { useState } from "react";
import { apiFetch } from "../api";
import "../styles/global.css";

function Recommend() {
  const [budget, setBudget] = useState("");
  const [category, setCategory] = useState("");
  const [results, setResults] = useState([]);

  const get = async () => {
    const res = await apiFetch("/recommend", {
      method: "POST",
      body: JSON.stringify({ budget, category })
    });

    const data = await res.json();
    setResults(Array.isArray(data) ? data : []);
  };

  return (
    <div className="page">
      <h2>Recommendations</h2>

      <input placeholder="Budget" onChange={(e)=>setBudget(e.target.value)} />
      <input placeholder="Category" onChange={(e)=>setCategory(e.target.value)} />

      <button onClick={get}>Get</button>

      {results.map((r,i)=>(
        <div className="card" key={i}>
          {r.destination} - {r.price}
        </div>
      ))}
    </div>
  );
}

export default Recommend;