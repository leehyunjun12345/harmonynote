import React, { useState } from "react";
import "./App.css";

import logo from "./assets/logo.png";
import dongle from "./assets/dongle.png";
import dongleH from "./assets/dongleH.png";
import dongleshadow from "./assets/dongleshadow.png";
import kaidan from "./assets/kaidan.png";
import NotDongle from "./assets/NotDongle.png";

import { Routes, Route, useNavigate } from "react-router-dom";

import ChatBotMain from "./chatbot/ChatBotMain.jsx";
import LoginPage from "./login/LoginPage.jsx";

// TeamPage / TeamMain.jsx
import TeamMain from "./TeamPage/TeamMain.jsx";

// TeamCreateLPage / TeamCreatePage.jsx
import TeamCreatePage from "./TeamCreateLPage/TeamCreatePage.jsx";

import TeamChoice from "./TeamChoice/TeamChoice.jsx";


function App() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const goLogin = () => navigate("/login");
  const goChatbot = () => navigate("/chatbot");
  const goTeamMain = () => navigate("/TeamPage");

  return (
    <>
      <Routes>

        {/* ⭐ 메인 페이지 */}
        <Route
          path="/"
          element={
            <div className="page">

              {/* HEADER */}
              <header className="header">
                <img src={logo} className="header-logo-img" />
                <div className="header-right">
                  <button className="btn-outline" onClick={goLogin}>
                    로그인
                  </button>

                  <button className="btn-black" onClick={goTeamMain}>
                    팀만들기
                  </button>
                </div>
              </header>

              {/* MAIN */}
              <main>

                {/* HERO SECTION */}
                <section className="hero">
                  <div className="hero-left">
                    <h1 className="hero-title">
                      하모니노트와 함께 더 좋은 팀을 만들어봐요!
                    </h1>
                    <p className="hero-sub">
                      하모니노트는 팀의 기록과 분위기를 분석하는 협업 도구입니다.
                    </p>

                    <button
                      className="btn-black hero-btn"
                      onClick={() => setShowModal(true)}
                    >
                      자세히 알아보기 &gt;
                    </button>
                  </div>

                  <div className="hero-right">
                    <img src={NotDongle} className="hero-arch" />
                    <img src={dongle} className="hero-circle" />
                    <img src={dongleshadow} className="hero-shadow" />
                  </div>
                </section>

                {/* FEATURE SECTION */}
                <section className="feature-section">

                  <div className="feature-row">
                    <div className="feature-number">01</div>
                    <div className="feature-text">
                      <h3>하모니노트는 팀원 간의 소통을 간편하게 해줍니다!</h3>
                      <p>팀의 일정과 노트를 한 화면에서 볼 수 있어요.</p>
                    </div>
                  </div>

                  <div className="feature-row reverse">
                    <div className="feature-number">02</div>
                    <div className="feature-text">
                      <h3>AI를 이용하여 팀의 분위기를 분석합니다</h3>
                      <p>회의록과 노트를 분석하여 팀 감정을 시각화합니다.</p>
                    </div>
                  </div>

                  <div className="feature-row">
                    <div className="feature-number">03</div>
                    <div className="feature-text">
                      <h3>팀워크의 문제를 빠르게 발견할 수 있어요!</h3>
                      <p>조기에 감지해 건강한 협업 문화를 만듭니다.</p>
                    </div>
                  </div>

                  <div className="feature-bottom-btn-wrap">
                    <button
                      className="btn-black feature-bottom-btn"
                      onClick={goChatbot}
                    >
                      작성하러 가기 &gt;
                    </button>
                  </div>

                </section>

                {/* BOTTOM SECTION */}
                <section className="bottom-section">

                  <div className="bottom-left">
                    <img src={NotDongle} className="bottom-arch" />
                    <div className="bottom-arch-text">사용자</div>
                    <img src={kaidan} className="bottom-stairs" />
                  </div>

                  <div className="bottom-right">
                    <div className="bottom-card-wrap">
                      <div className="bottom-card-bg"></div>
                      <div className="bottom-card-inner">
                        <p className="bottom-card-title">최신글01</p>
                        <p className="bottom-card-line">내용 - 00-00-00-00</p>
                        <p className="bottom-card-line">내용 - 00-00-00-00</p>
                        <p className="bottom-card-line">내용 - 00-00-00-00</p>
                      </div>
                    </div>

                    <div className="bottom-next-box">다음 분석결과</div>
                  </div>

                </section>

              </main>

              {/* FOOTER */}
              <footer className="footer">
                <div className="footer-text-groups">

                  <div className="footer-group">
                    <h4>· 개발자</h4>
                    <p>backend - 노재혁</p>
                    <p>frontend - 이현준</p>
                    <p>design - 정현규</p>
                  </div>

                  <div className="footer-group">
                    <h4>· 전화번호</h4>
                    <p>노재혁: 010-1234-5678</p>
                    <p>이현준: 010-9876-5432</p>
                    <p>정현규: 010-0000-11234</p>
                  </div>

                  <div className="footer-group">
                    <h4>· Gmail</h4>
                    <p>sdh240407@sdh.hs.kr</p>
                    <p>sdh240419@sdh.hs.kr</p>
                    <p>sdh240319@sdh.hs.kr</p>
                  </div>

                </div>

                <div className="footer-logo-wrap">
                  <img src={dongleH} className="footer-logo-img" />
                </div>
              </footer>

              {/* MODAL */}
              {showModal && (
                <div className="modal-overlay">
                  <div className="modal-box">
                    <h2>Harmony Note 소개</h2>
                    <p>
                      하모니노트는 팀원들이 자신의 감정을 안전하게 기록하고,
AI가 이를 분석해 팀 전체 분위기를 한눈에 보여주는 서비스입니다.
솔직한 마음을 나누고, 건강한 소통 문화를 만들어 보세요.
                    </p>
                    <button
                      className="close-btn"
                      onClick={() => setShowModal(false)}
                    >
                      닫기
                    </button>
                  </div>
                </div>
              )}

            </div>
          }
        />

        {/* ⭐ Route 설정 */}

        {/* 챗봇 */}
        <Route path="/chatbot" element={<ChatBotMain />} />

        {/* 로그인 */}
        <Route path="/login" element={<LoginPage />} />

        {/* 팀 메인 */}
        <Route path="/TeamPage" element={<TeamMain />} />

        {/* 팀 생성 */}
        <Route path="/TeamPage/TeamCreatePage" element={<TeamCreatePage />} />

        <Route path="/TeamChoice" element={<TeamChoice />} />

      </Routes>
    </>
  );
}

export default App;
