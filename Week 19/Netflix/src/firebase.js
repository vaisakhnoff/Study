import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { getFirestore, addDoc, collection } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA794Hjm8Li4PiASYHxjVmPQkjteNiDb9s",
  authDomain: "netflix-clone-a4dac.firebaseapp.com",
  projectId: "netflix-clone-a4dac",
  storageBucket: "netflix-clone-a4dac.firebasestorage.app",
  messagingSenderId: "356718876051",
  appId: "1:356718876051:web:8f53e8dd35e66a8f4a8466",
};


const app = initializeApp(firebaseConfig);


const auth = getAuth(app);

const db = getFirestore(app);


const signup = async (name, email, password) => {
  const res = await createUserWithEmailAndPassword(auth, email, password);
  const user = res.user;

  await addDoc(collection(db, "users"), {
    uid: user.uid,
    name,
    authProvider: "local",
    email,
  });

  return user;
};

const login = async (email, password) => {
  return await signInWithEmailAndPassword(auth, email, password);
};

const logout = async () => {
  await signOut(auth);
};

export { auth, db, login, signup, logout };
