import React, { useState } from "react";
import "./Task7.css";

function Task7() {
  // State for current input
  const [message, setMessage] = useState("");

  // State for all messages
  const [messages, setMessages] = useState([]);

  // Function to send message
  const sendMessage = () => {
    if (message.trim() === "") {
      return;
    }

    setMessages([...messages, message]);
    setMessage("");
  };

  return (
    <div className="chat-container">
      <h2>Mini Chat Application</h2>

      <div className="input-section">
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button onClick={sendMessage}>
          Send Message
        </button>
      </div>

      <div className="message-container">
        {messages.map((msg, index) => (
          <div className="message" key={index}>
            {msg}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Task7;