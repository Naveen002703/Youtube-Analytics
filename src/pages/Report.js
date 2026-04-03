import React, { useState } from "react";
import axios from "axios";

function Report() {
  const [report, setReport] = useState({});

  const analyze = () => {
    axios.post("http://localhost:5000/api/analyze", [])
      .then(res => setReport(res.data));
  };

  return (
    <div className="card">
      <h2>AI Report</h2>
      <button onClick={analyze}>Analyze Growth</button>

      {report.totalViews && (
        <>
          <p>Total Views: {report.totalViews}</p>
          <p>Avg Views: {report.avgViews}</p>
          <p>Best Time: {report.bestTime}</p>
        </>
      )}
    </div>
  );
}

export default Report;