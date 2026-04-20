import { useState } from "react";
import { apiFetch } from "../api";
import "../styles/global.css";

function Sentiment() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const analyze = async () => {
    const res = await apiFetch("/predict-sentiment", {
      method: "POST",
      body: JSON.stringify({ text })
    });

    const data = await res.json();
    setResult(data.sentiment || "No result");
  };

  return (
    <div className="page">
      <h2>Sentiment Analysis</h2>

      <textarea onChange={(e)=>setText(e.target.value)} />
      <br />

      <button onClick={analyze}>Analyze</button>

      {result && <p className="result">Result: {result}</p>}
    </div>
  );
}

export default Sentiment;