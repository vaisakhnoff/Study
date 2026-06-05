import React from 'react';
import { signInWithPopup, signInWithRedirect } from "firebase/auth";
import { auth, googleProvider } from "../../Firebase/Firebase"; // Import from your config
import google_logo from '../../assets/google.png'
const Login = ({ setShowLogin }) => {

  const handleGoogleLogin = async () => {
    try {
      // This line opens the Google sign-in window
      const result = await signInWithPopup(auth, googleProvider);
      console.log("User logged in:", result.user);
      setShowLogin(false); // Close the modal after successful login
    } catch (error) {
      console.warn('Popup sign-in failed, falling back to redirect:', error);
      try {
        await signInWithRedirect(auth, googleProvider);
      } catch (redirectErr) {
        console.error("Redirect login failed:", redirectErr);
        alert("Failed to login with Google");
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-100">
      <div className="bg-white p-10 rounded-lg shadow-2xl w-100">
        <h2 className="text-2xl font-bold text-olx-blue mb-8">Login / Signup</h2>
        
        {/* Update your button to call handleGoogleLogin */}
        <button 
          onClick={handleGoogleLogin}
          aria-label="Continue with Google"
          className="w-full border-2 border-olx-blue py-3 rounded font-bold hover:bg-gray-100 transition flex items-center justify-center gap-3"
        >
          <img src={google_logo} alt="Google logo" className="w-5 h-5" />
          <span>Continue with Google</span>
        </button>
        
        <button onClick={() => setShowLogin(false)} className="mt-6 text-sm text-gray-500 underline block mx-auto">
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default Login;