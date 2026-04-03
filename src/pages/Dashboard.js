import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Dashboard.css";

function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/analytics")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      {data ? (
        <div className="grid">

          <div className="card">
            <h2>Views</h2>
            <p>{data.views}</p>
          </div>

          <div className="card">
            <h2>Subscribers</h2>
            <p>{data.subscribers}</p>
          </div>

          <div className="card">
            <h2>Likes</h2>
            <p>{data.likes}</p>
          </div>

          <div className="card">
            <h2>Best Time</h2>
            <p>{data.bestUploadTime}</p>
          </div>

        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default Dashboard;