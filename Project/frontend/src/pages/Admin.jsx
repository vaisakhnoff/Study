import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import ProfileModal from "../components/ProfileModal";
import { deleteUser, fetchUsers, updateUser } from "../features/users/userSlice";

const Admin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const {  user : loggedUser , isAuthenticated, role } = useSelector((state) => state.auth);
  const { list } = useSelector((state) => state.users);
  const adminCount = list.filter((u) => u.role === "admin").length;

  useEffect(() => {
    if (!isAuthenticated || role !== "admin") {
      navigate("/");
    }
  }, [isAuthenticated, role, navigate]);

  useEffect(() => {
    if (role !== "admin") return;

    const handler = setTimeout(() => {
      dispatch(fetchUsers(search));
    }, 400);

    return () => clearTimeout(handler);
  }, [search, dispatch, role]);

 

  if (role !== "admin") {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header onProfileClick={() => setIsProfileModalOpen(true)} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Dashboard Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-xl shadow-lg p-6 sm:p-8 mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold flex items-center">
            <i className="fa-solid fa-shield-halved mr-3"></i>
            Admin Dashboard
          </h1>
          <p className="text-purple-100 mt-2 text-sm sm:text-base">
            Manage users and system settings
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-semibold">
                  Total Users
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-2">
                  {list.length}
                </p>
              </div>
              <i className="fa-solid fa-users text-4xl text-blue-500 opacity-30"></i>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-semibold">
                  Admin Count
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-purple-600 mt-2">
                  {adminCount}
                </p>
              </div>
              <i className="fa-solid fa-crown text-4xl text-purple-500 opacity-30"></i>
            </div>
          </div>

        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-8">

          {/* User Management */}
          <div className="bg-white rounded-xl shadow-lg p-6">

            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-6 flex items-center border-b pb-4">
              <i className="fa-solid fa-users mr-3 text-purple-500"></i>
              User Management
            </h2>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
              <div className="flex-1">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search users by name or email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <p className="text-gray-600 text-sm">
                Showing <span className="font-semibold">{list.length}</span> users
              </p>
            </div>

            {/* Table Wrapper for Mobile */}
            <div className="overflow-x-auto">

              <table className="min-w-full text-sm">

                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-gray-700 font-semibold">
                      Name
                    </th>
                    <th className="px-4 py-3 text-left text-gray-700 font-semibold">
                      Email
                    </th>
                    <th className="px-4 py-3 text-left text-gray-700 font-semibold">
                      Role
                    </th>
                    <th className="px-4 py-3 text-left text-gray-700 font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {list.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    list.map((u) => (
                      <tr key={u._id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-4">
                          <div className="flex items-center">
                            {u?.profileImage ? (
                              <img
                                src={`http://localhost:5000${u.profileImage}`}
                                alt={u.name}
                                className="w-9 h-9 rounded-full mr-3 object-cover"
                              />
                            ) : (
                              <div className="w-9 h-9 rounded-full bg-purple-500 flex items-center justify-center mr-3 text-white text-sm font-bold">
                                {u?.name?.charAt(0)}
                              </div>
                            )}

                            <span className="font-semibold text-gray-800">
                              {u?.name}
                            </span>
                          </div>
                        </td>

                        <td className="px-4 py-4 text-gray-600">{u?.email}</td>

                        <td className="px-4 py-4">
                          <span className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 text-xs rounded-full font-semibold capitalize">
                            <i className="fa-solid fa-crown mr-1"></i>
                            {u.role}
                          </span>
                        </td>

                        <td className="px-4 py-4 flex flex-wrap gap-2">
                          <button
                            className="text-indigo-600 hover:text-indigo-800 font-semibold text-sm"
                            disabled={loggedUser?._id === u._id}
                            onClick={() =>
                              dispatch(
                                updateUser({
                                  id: u._id,
                                  data: {
                                    role: u.role === "admin" ? "user" : "admin",
                                  },
                                })
                              )
                            }
                          >
                            <i className="fa-solid fa-user-plus mr-1"></i>
                            {u.role === "admin" ? "Make User" : "Make Admin"}
                          </button>

                          {loggedUser?._id !== u._id && (
                            <button
                              className="text-red-500 hover:text-red-700 font-semibold text-sm"
                              onClick={() => dispatch(deleteUser(u._id))}
                            >
                              <i className="fa-solid fa-trash mr-1"></i>
                              Delete
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>

              </table>

            </div>

            <div className="mt-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
              <p className="text-gray-600 text-sm">
                Showing <span className="font-semibold">1</span> of{" "}
                <span className="font-semibold">1</span> users
              </p>
            </div>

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

export default Admin;