import React, { useState } from "react";
import axios from "axios";
import "../styles/chatbot.css";

function Chatbot() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!msg.trim()) return;

    const userMessage = { type: "user", text: msg };
    setChat(prev => [...prev, userMessage]);

    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        message: msg
      });

      const botMessage = { type: "bot", text: res.data.reply };

      setChat(prev => [...prev, botMessage]);
    } catch (err) {
      console.log(err);
    }

    setMsg("");
  };

  return (
    <div className="chatbot-container">
      <h2>🤖 AI Chatbot</h2>

      <div className="chat-box">
        {chat.map((c, i) => (
          <div key={i} className={`message ${c.type}`}>
            <p>{c.text}</p>
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Ask about YouTube growth..."
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default Chatbot;