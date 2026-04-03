import React from "react";
import "../styles/Login.css";

function Login() {
  return (
    <div className="login-container">
      <div className="login-card">
        <h1>YouTube AI</h1>
        <p>Smart YouTube Growth Analyzer 🚀</p>

        <a href="http://localhost:5000/auth/google">
          <button className="google-btn">Login with Google</button>
        </a>
      </div>
    </div>
  );
}

export default Login;