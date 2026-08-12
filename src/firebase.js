import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBVOmHpkdE6tUSja2e_ZqqbdrcZpSwZpFc",
  authDomain: "movies-info-67463.firebaseapp.com",
  projectId: "movies-info-67463",
  storageBucket: "movies-info-67463.firebasestorage.app",
  messagingSenderId: "989800333117",
  appId: "1:989800333117:web:ec5b5857525a14efe38f54"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);