import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loadUser } from "../features/auth/authSlice";
import Header from "../components/Header";
import ProfileModal from "../components/ProfileModal";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const { user, isAuthenticated, status, role } = useSelector(
    (state) => state.auth
  );


  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    } else if (!user && status !== "loading") {
      dispatch(loadUser());
    }
  }, [isAuthenticated, user, status, dispatch, navigate]);

  // Redirect when auth fails
  useEffect(() => {
    if (status === "failed" && !isAuthenticated) {
      navigate("/login");
    }
  }, [status, isAuthenticated, navigate]);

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

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-center">
          <p className="text-red-600 font-semibold mb-4">Session Expired</p>
          <p className="text-gray-600 mb-6">Please log in again to continue</p>
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onProfileClick={() => setIsProfileModalOpen(true)} />

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome back, {user.name}!</h1>
          <p className="text-blue-100">
            {role === "admin"
              ? "You have admin privileges. Great responsibility!"
              : "Ready to explore your dashboard?"}
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* User Profile Card */}
          <div className="md:col-span-1 bg-white rounded-lg shadow-lg p-6">
            <div className="text-center">
              {user.profileImage ? (
                <img src={`http://localhost:5000${user.profileImage}`}
                  alt={user.name}
                  className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-blue-500 shadow-md mb-4"
                />
              ) : (
                <div className="w-32 h-32 rounded-full mx-auto bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center border-4 border-blue-500 shadow-md mb-4">
                  <i className="fa-solid fa-user text-5xl text-white"></i>
                </div>
              )}

              <h2 className="text-2xl font-bold text-gray-800 mb-1">
                {user.name}
              </h2>
              <p className="text-gray-600 mb-4">{user.email}</p>

              <span
                className={`inline-block px-4 py-1 rounded-full font-semibold text-sm mb-6 ${
                  role === "admin"
                    ? "bg-purple-100 text-purple-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                <i
                  className={`fa-solid mr-2 ${
                    role === "admin" ? "fa-crown" : "fa-user"
                  }`}
                ></i>
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </span>

              <button
                onClick={() => setIsProfileModalOpen(true)}
                className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition font-semibold"
              >
                <i className="fa-solid fa-edit mr-2"></i>
                Edit Profile
              </button>
            </div>
          </div>

          {/* User Information Card */}
          <div className="md:col-span-2 bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <i className="fa-solid fa-user-circle text-blue-500 mr-3"></i>
              Account Information
            </h3>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <i className="fa-solid fa-envelope text-blue-500 text-xl mt-1"></i>
                </div>
                <div className="ml-4">
                  <p className="text-gray-600 text-sm font-semibold">Email</p>
                  <p className="text-gray-800 font-medium">{user.email}</p>
                </div>
              </div>

              {/* Full Name */}
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <i className="fa-solid fa-user text-blue-500 text-xl mt-1"></i>
                </div>
                <div className="ml-4">
                  <p className="text-gray-600 text-sm font-semibold">Full Name</p>
                  <p className="text-gray-800 font-medium">{user.name}</p>
                </div>
              </div>

              

              {/* Role */}
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <i
                    className={`fa-solid text-xl mt-1 ${
                      role === "admin"
                        ? "fa-crown text-purple-500"
                        : "fa-user-tie text-blue-500"
                    }`}
                  ></i>
                </div>
                <div className="ml-4">
                  <p className="text-gray-600 text-sm font-semibold">Role</p>
                  <p className="text-gray-800 font-medium capitalize">
                    {role || "User"}
                  </p>
                </div>
              </div>

              
            </div>

            {/* Admin Panel Access */}
            {role === "admin" && (
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                  <p className="text-purple-900 font-semibold mb-3">
                    <i className="fa-solid fa-shield mr-2"></i>
                    Admin Access Available
                  </p>
                  <button
                    onClick={() => navigate("/admin")}
                    className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition font-semibold w-full sm:w-auto"
                  >
                    <i className="fa-solid fa-sliders mr-2"></i>
                    Go to Admin Panel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <i className="fa-solid fa-file text-3xl text-blue-500 mb-3"></i>
            <p className="text-gray-600 text-sm">Total Profile</p>
            <p className="text-2xl font-bold text-gray-800">1</p>
          </div>

         

          <div className="bg-white rounded-lg shadow p-6 text-center">
            <i
              className={`fa-solid text-3xl mb-3 ${
                role === "admin"
                  ? "fa-crown text-purple-500"
                  : "fa-user text-blue-500"
              }`}
            ></i>
            <p className="text-gray-600 text-sm">Your Privileges</p>
            <p className="text-2xl font-bold text-gray-800 capitalize">{role}</p>
          </div>
        </div>
      </div>

      {/* Profile Modal */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />
    </div>
  );
};

export default Home;
