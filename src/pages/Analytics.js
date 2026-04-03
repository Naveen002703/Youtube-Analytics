import { useEffect, useState } from "react";
import axios from "axios";

function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/analytics")
      .then(res => setData(res.data))
      .catch(err => console.log("Error:", err));
  }, []);

  return (
    <div style={{ color: "white", padding: "20px" }}>
      <h1>Analytics</h1>

      {data ? (
        <>
          <p>Views: {data.views}</p>
          <p>Subscribers: {data.subscribers}</p>
          <p>Likes: {data.likes}</p>
          <p>Best Time: {data.bestUploadTime}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default Analytics;