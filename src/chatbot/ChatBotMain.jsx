import React, { useState } from "react";
import "./ChatBotMain.css";

import fileIcon from "../assets/file.png";
import logo from "../assets/logo.png";

import { sendToGemini } from "../api/chat";
import { useNavigate } from "react-router-dom";   // ⭐ 추가

export default function ChatBotMain() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const navigate = useNavigate();                  // ⭐ 추가

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput("");

    setMessages(prev => [...prev, { role: "user", text: userMessage }]);

    const reply = await sendToGemini(
      userMessage,
      import.meta.env.VITE_GEMINI_API_KEY
    );

    setMessages(prev => [...prev, { role: "ai", text: reply }]);
  };

  const goHome = () => navigate("/");              // ⭐ 메인 화면 이동 함수

  return (
    <div className="chatbot-wrapper">

      {/* HEADER */}
      <header className="cb-header">
        <img src={logo} className="cb-logo" alt="logo" />

        <div className="cb-btn-area">
          <button className="cb-btn white">list</button>

          {/* ⭐ goHome 적용 */}
          <button className="cb-btn black" onClick={goHome}>
            go back
          </button>
        </div>
      </header>

      <div className="cb-header-line"></div>

      <main className="cb-main">
        <div className="chat-area">
          {messages.map((m, i) => (
            <div key={i} className={m.role === "user" ? "msg-user" : "msg-ai"}>
              {m.text}
            </div>
          ))}
        </div>
      </main>

      <footer className="cb-footer">
        <div className="cb-input-container">
          <img src={fileIcon} className="cb-small-icon" />

          {/* 엔터 전송 */}
          <input
            className="cb-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend();
              }
            }}
          />
        </div>

        <button className="cb-play-btn" onClick={handleSend}>▶</button>
      </footer>
    </div>
  );
}
