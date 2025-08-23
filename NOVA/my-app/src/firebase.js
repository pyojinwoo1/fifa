import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase 설정
const firebaseConfig = {
  apiKey: "AIzaSyA_Y8b_zTkKaX4s5aMQCG11Cw84yxBrg10",
  authDomain: "f-info-80edb.firebaseapp.com",
  projectId: "f-info-80edb",
  storageBucket: "f-info-80edb.firebasestorage.app",
  messagingSenderId: "117555606378",
  appId: "1:117555606378:web:5661a730022e97b5feeb13"
};

// Firebase 초기화
const app = initializeApp(firebaseConfig);

// Firestore DB 초기화
export const db = getFirestore(app);
