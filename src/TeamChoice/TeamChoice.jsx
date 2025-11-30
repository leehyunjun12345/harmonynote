import React from "react";
import "./TeamChoice.css";

import logo from "../assets/logo.png";
import dongle from "../assets/dongle.png";          // 동그라미
import shadow from "../assets/dongleshadow.png";    // 그림자

import { useNavigate } from "react-router-dom";

export default function TeamChoice() {
  const navigate = useNavigate();

  const goChatbot = () => navigate("/chatbot");
  const goBack = () => navigate("/TeamPage");
  const goHome = () => navigate("/");   // ⭐ 메인 페이지로 이동

  return (
    <div className="tch-wrapper">
      {/* HEADER */}
      <header className="tch-header">
        <img src={logo} className="tch-logo" alt="Harmony note" />

        <div className="tch-header-right">
          <button className="tch-btn white" onClick={goChatbot}>
            chating
          </button>
          <button className="tch-btn black" onClick={goBack}>
            AI Counseling
          </button>
        </div>
      </header>

      <div className="tch-header-line" />

      {/* MAIN */}
      <main className="tch-main">
        {/* 왼쪽 타이틀 영역 */}
        <div className="tch-left">
          <h1 className="tch-title">
            하모니 노트에 자신이 원하는 팀으로 찾아가세요!
          </h1>
          <p className="tch-sub">
            자신이 원하는 팀에서 이야기를 해나가세요!
          </p>
        </div>

        {/* 오른쪽 폼 영역 */}
        <div className="tch-right">
          <div className="tch-form-group">
            <label className="tch-label">team name</label>
            <div className="tch-line" />
            <input className="tch-input" placeholder="name" />
          </div>

          <div className="tch-form-group">
            <label className="tch-label">team code</label>
            <div className="tch-line" />
            <input className="tch-input" placeholder="code" />
          </div>

          <div className="tch-submit-wrap">
            {/* ⭐ 클릭 시 메인(app.jsx)으로 이동 */}
            <button className="tch-submit" onClick={goHome}>
              팀선택하기
            </button>
          </div>
        </div>

        {/* 왼쪽 아래 동그라미 + 그림자 */}
        <div className="tch-circle-wrap">
          <img src={dongle} className="tch-circle" alt="circle" />
          <img src={shadow} className="tch-circle-shadow" alt="shadow" />
        </div>
      </main>

      {/* 맨 아래 가로선 */}
      <div className="tch-bottom-line" />
    </div>
  );
}
