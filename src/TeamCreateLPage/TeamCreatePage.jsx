import React from "react";
import "./TeamCreatePage.css";

import logo from "../assets/logo.png";
import dongle from "../assets/dongle.png";
import shadow from "../assets/dongleshadow.png";

import { useNavigate } from "react-router-dom";

export default function TeamCreatePage() {
  const navigate = useNavigate();

  const goChatbot = () => navigate("/chatbot");
  const goBack = () => navigate("/TeamPage");
  const goHome = () => navigate("/");   // ⭐ 메인(app.jsx 메인 화면)으로 이동

  return (
    <div className="tc-wrapper">
      {/* HEADER */}
      <header className="tc-header">
        <img src={logo} className="tc-logo" alt="logo" />

        <div className="tc-header-right">
          <button className="tc-btn white" onClick={goChatbot}>
            chating
          </button>
          <button className="tc-btn black" onClick={goBack}>
            AI Counseling
          </button>
        </div>
      </header>

      <div className="tc-header-line"></div>

      {/* MAIN */}
      <main className="tc-main">
        {/* LEFT : 제목 + 동그라미 */}
        <div className="tc-left">
          <div className="tc-left-text">
            <h1 className="tc-title">하모니 노트에 자신의 팀을 알려주세요!</h1>
            <p className="tc-sub">자신의 팀에 대한 이야기를 해주세요!</p>
          </div>

          <div className="tc-left-circle">
            <img src={dongle} className="tc-dongle" alt="dongle" />
            <img src={shadow} className="tc-shadow" alt="shadow" />
          </div>
        </div>

        {/* RIGHT : 폼 */}
        <div className="tc-right">
          <div className="tc-form-group">
            <label className="tc-label">team name</label>
            <div className="tc-line"></div>
            <input className="tc-input" placeholder="name" />
          </div>

          <div className="tc-form-group">
            <label className="tc-label">team content</label>
            <div className="tc-line"></div>
            <textarea className="tc-textarea" placeholder="content" />
          </div>

          <div className="tc-submit-wrap">
            {/* ⭐ 클릭 시 메인 페이지 이동 */}
            <button className="tc-submit" onClick={goHome}>
              팀생성하기
            </button>
          </div>
        </div>
      </main>

      <div className="tc-bottom-line"></div>
    </div>
  );
}
