import { useState } from "react";
import { apiFetch } from "../api";
import "../styles/global.css";

function Sentiment() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    setLoading(true);

    const res = await apiFetch("/predict-sentiment", {
      method: "POST",
      body: JSON.stringify({ text })
    });

    const data = await res.json();
    setResult(data.sentiment || "No result");
    setLoading(false);
  };

  return (
    <div className="page">
      <h2>Sentiment Analysis</h2>

      <textarea
        placeholder="Enter review..."
        onChange={(e)=>setText(e.target.value)}
      />

      <button onClick={analyze}>Analyze</button>

      {loading && <p>Analyzing...</p>}

      {result && (
        <div className="card">
          <h3>Result</h3>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}

export default Sentiment;