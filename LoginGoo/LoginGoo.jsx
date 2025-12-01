import React from "react";
import "./LoginGoo.css";

import logo from "../assets/logo.png";
import circle from "../assets/dongle.png";
import shadow from "../assets/dongleshadow.png";
import nagara from "../assets/nagara.png";

export default function LoginGoo() {
  return (
    <div className="lg-wrapper">
      {/* HEADER */}
      <header className="lg-header">
        <img src={logo} className="lg-logo" />

        <div className="lg-right">
          <button className="lg-btn white">email</button>
          <button className="lg-btn black">teamcreating</button>

          <div className="lg-icon">
            <img src={nagara} alt="icon" />
          </div>
        </div>
      </header>

      <div className="lg-header-line"></div>

      {/* MAIN */}
      <main className="lg-main">
        {/* LEFT TEXT */}
        <div className="lg-left">
          <h1 className="lg-title">하모니노트와 함께 더 좋은 팀을 만들어요!</h1>
          <p className="lg-sub">
            하모니 노트는 AI를 이용해 분위기를 읽어 줍니다.
          </p>

          <button className="lg-detail-btn">자세히 알아보기 &gt;</button>
        </div>

        {/* RIGHT SHAPES */}
        <div className="lg-right-shape">
          <div className="lg-arch-box"></div>

          <div className="lg-circle-wrap">
            <img src={circle} className="lg-circle" />
            <img src={shadow} className="lg-shadow" />
          </div>
        </div>
      </main>
    </div>
  );
}
