import React from "react";
import "./LoginPage.css";

import logo from "../assets/logo.png";
import dongle from "../assets/dongle.png";
import shadow from "../assets/dongleshadow.png";

import { useNavigate } from "react-router-dom";

// Firebase
import { auth, provider } from "../firebase/firebase";
import { signInWithPopup } from "firebase/auth";

export default function LoginPage() {
  const navigate = useNavigate();

  /** 🔥 Google 로그인 */
  const googleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      console.log("로그인 성공:", user);

      // 로그인 토큰(localStorage 저장)
      const token = await user.getIdToken();
      localStorage.setItem("userToken", token);
      localStorage.setItem("userEmail", user.email);
      localStorage.setItem("userUid", user.uid);

      alert(`${user.displayName}님 환영합니다!`);

      // 로그인 후 메인페이지로 이동
      navigate("/");
    } catch (error) {
      console.error("로그인 실패:", error);
      alert("로그인 중 오류가 발생했어요 😢");
    }
  };

  /** 페이지 이동 버튼 */
  const goMain = () => navigate("/");
  const goSignup = () => navigate("/signup");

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

        {/* RIGHT SIDE */}
        <div className="login-card">
          <h2 className="card-title">Sign In</h2>

          {/* 🔥 Google Login Button */}
          <button className="google-btn" onClick={googleLogin}>
            Google로 로그인하기
          </button>

          <div className="divider">또는</div>

          <input className="login-input" placeholder="Id" />
          <input className="login-input" type="password" placeholder="password" />

          <button className="login-btn">로그인</button>
        </div>

      </div>
    </div>
  );
}
