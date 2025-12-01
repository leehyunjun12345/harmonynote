// src/firebase/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Firebase 프로젝트 설정
const firebaseConfig = {
  apiKey: "AIzaSyA5jcZHEcjuZbEdERlsmC-C9VS0ni55z8A",
  authDomain: "harmonynote-6ef20.firebaseapp.com",
  projectId: "harmonynote-6ef20",
  storageBucket: "harmonynote-6ef20.firebasestorage.app",
  messagingSenderId: "1093738430642",
  appId: "1:1093738430642:web:dda8aa0f3053f2a29b89ab",
};

// Firebase 초기화
export const app = initializeApp(firebaseConfig);

// Firebase Auth + Google Provider export
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
