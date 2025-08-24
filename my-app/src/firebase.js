import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA_Y8b_zTkKaX4s5aMQCG11Cw84yxBrg10",
  authDomain: "f-info-80edb.firebaseapp.com",
  projectId: "f-info-80edb",
  storageBucket: "f-info-80edb.firebasestorage.app",
  messagingSenderId: "117555606378",
  appId: "1:117555606378:web:5661a730022e97b5feeb13"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
