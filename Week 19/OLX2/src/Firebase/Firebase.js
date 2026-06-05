import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Import the functions you need from the SDKs you need


const firebaseConfig = {
  apiKey: "AIzaSyCwtcKuqqFWkhlS2JUGVD-ln2aQUP4i1AI",
  authDomain: "olx-clone-8ca37.firebaseapp.com",
  projectId: "olx-clone-8ca37",
  storageBucket: "olx-clone-8ca37.firebasestorage.app",
  messagingSenderId: "343812170724",
  appId: "1:343812170724:web:03e37d290b2a97b6e69df1"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();