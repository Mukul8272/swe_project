// frontend/src/components/Discussion.js
import React, { useState, useEffect } from "react";

const Discussion = ({ courseId }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const fetchMessages = () => {
    fetch(`http://localhost:5000/api/discussions/course/${courseId}`)
      .then((res) => res.json())
      .then(setMessages);
  };

  useEffect(() => {
    fetchMessages();
  }, [courseId]);

  const sendMessage = async () => {
    await fetch("http://localhost:5000/api/discussions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ course: courseId, message: input, user: "USER_ID" }),
    });
    setInput("");
    fetchMessages();
  };

  return (
    <div>
      <h3>Discussion</h3>
      <ul>
        {messages.map((msg) => (
          <li key={msg._id}>
            <b>{msg.user?.name}</b>: {msg.message}
          </li>
        ))}
      </ul>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message"
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default Discussion;
