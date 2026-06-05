import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, updateProfile } from "firebase/auth";
import { auth, login as firebaseLogin, signup as firebaseSignup, logout as firebaseLogout } from "../firebase";



const AuthContext = createContext(null);

export const useAuth = ()=> useContext(AuthContext);

export const AuthProvider = ({children}) =>{

    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser);
            setLoading(false)
        });
        return()=>unsubscribe()
    },[])


 const login = async (email, password) => {
    return await firebaseLogin(email, password);
  };

  const signup = async (name, email, password) => {
    const userCredential = await firebaseSignup(name, email, password);
    if (auth.currentUser) {
      await updateProfile(auth.currentUser, { displayName: name });
    }
    return userCredential;
  };

  const logout = async () => {
    return await firebaseLogout();
  };

    const value = {
    user,
    loading,
    login,
    signup,
    logout,
  };

    return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );

};



