import React from "react";
import "./LoginPage.css";

import logo from "../assets/logo.png";
import dongle from "../assets/dongle.png";
import shadow from "../assets/dongleshadow.png";

import { useNavigate } from "react-router-dom";   // ⬅️ 추가됨!!

export default function LoginPage() {

  const navigate = useNavigate(); // ⬅️ 네비게이트 생성

  const goMain = () => {
    navigate("/");   // ⬅️ 메인 페이지로 이동
  };

  const goSignup = () => {
    navigate("/signup"); // 회원가입 페이지 만들면 사용 가능
  };

  return (
    <div className="login-wrapper">

      {/* HEADER */}
      <header className="login-header">
        <img src={logo} className="login-logo" />

        <div className="login-header-right">
          <button className="top-btn white" onClick={goMain}>main page</button>
          <button className="top-btn black" onClick={goSignup}>sign up</button>
        </div>
      </header>

      <div className="login-header-line" />

      {/* MAIN CONTENT */}
      <div className="login-container">

        {/* LEFT SIDE */}
        <div className="left-box">
          <h2 className="left-title">
            로그인하고 AI를 이용하여 팀 분위기를 좋게하세요!
          </h2>
          <p className="left-sub">AI는 팀을 응원해줄거예요!</p>


          <div className="circle-wrap">
            <img src={dongle} className="left-circle" />
            <img src={shadow} className="left-shadow" />
          </div>
        </div>

        {/* RIGHT SIDE (LOGIN BOX) */}
        <div className="login-card">
          <h2 className="card-title">Sign In</h2>

          <button className="google-btn">Google로 로그인하기</button>

          <div className="divider">또는</div>

          <input className="login-input" placeholder="Id" />
          <input className="login-input" type="password" placeholder="password" />

          <button className="login-btn">로그인</button>

        </div>

      </div>
    </div>
  );
}
