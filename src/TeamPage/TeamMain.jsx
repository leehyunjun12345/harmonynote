import React from "react";
import "./TeamMain.css";

import logo from "../assets/logo.png";
import NotDongle from "../assets/NotDongle.png";
import longDongle from "../assets/longDongle.png";

import { useNavigate } from "react-router-dom"; 

export default function TeamMain() {
  const navigate = useNavigate();

  const goChatbot = () => navigate("/chatbot");

  const goTeamCreate = () => navigate("/TeamPage/TeamCreatePage");

  // ⭐ 팀선택하기 -> TeamChoice 페이지 이동
  const goTeamChoice = () => navigate("/TeamChoice");

  return (
    <div className="team-wrapper">
      <header className="team-header">
        <img src={logo} className="team-logo" />

        <div className="team-header-right">
          <button className="top-btn white" onClick={goChatbot}>
            chatting
          </button>
          <button className="top-btn black">AI Counseling</button>
        </div>
      </header>

      <div className="team-header-line" />

      <main className="team-main">

        <div className="left-shape-box">
          <img src={NotDongle} className="big-dongle" />
          <img src={longDongle} className="big-shadow" />
        </div>

        <div className="right-content">

          <section className="team-section">
            <div className="team-text-box">
              <h2 className="team-title">하모니 노트에 자신의 팀을 알려주세요!</h2>
              <p className="team-sub">자신의 팀에 대한 이야기를 해주세요!</p>

              <button className="team-btn" onClick={goTeamCreate}>
                팀생성하기
              </button>
            </div>
          </section>

          <div className="team-section-line" />

          <section className="team-section">
            <div className="team-text-box">
              <h2 className="team-title">하모니 노트에 자신이 원하는 팀으로 찾아가세요!</h2>
              <p className="team-sub">자신이 원하는 팀에서 이야기를 해나가세요!</p>

              {/* ⭐ 팀선택하기 -> TeamChoice 이동 */}
              <button className="team-btn" onClick={goTeamChoice}>
                팀선택하기
              </button>
            </div>
          </section>

          <div className="team-section-line" />

        </div>
      </main>
    </div>
  );
}
