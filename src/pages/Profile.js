import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/profile")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "30px", color: "white" }}>
      <h1>Profile</h1>

      {data ? (
        <>
          <p>Channel Name: {data.channelName}</p>
          <p>Subscribers: {data.subscribers}</p>
          <p>Total Views: {data.totalViews}</p>
          <p>Videos: {data.videos}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default Profile;