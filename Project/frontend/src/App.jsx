import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { loadUser } from "./features/auth/authSlice";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import ProtectedRoute from "./routes/ProtectedRoutes";

function App() {
  const dispatch = useDispatch();
  const { status } = useSelector((state) => state.auth);

 
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      dispatch(loadUser());
    }
  }, [dispatch]);


  if (status === "loading") {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-center">
          <i className="fa-solid fa-spinner fa-spin text-4xl text-blue-500 mb-4"></i>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />


        <Route path="/" element={
          <ProtectedRoute allowedRoles={['user','admin']}>
        <Home/>
          </ProtectedRoute>
        }/>

        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={['admin']}>
           <Admin/>
          </ProtectedRoute>
        }/>
       
      </Routes>
    </BrowserRouter>
  );
}

export default App;