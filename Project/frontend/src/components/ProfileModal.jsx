import React, { useState} from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "../features/auth/authSlice";

const ProfileModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { user, status, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState(() => ({
    name: user?.name ?? "",
    profileImage: null,
  }));

    const [previewImage, setPreviewImage] = useState(user?.profileImage ? `http://localhost:5000${user.profileImage}` : null)

  const [validationErrors, setValidationErrors] = useState({});



  const handleNameChange = (e) => {
    setFormData({ ...formData, name: e.target.value });
    setValidationErrors({ ...validationErrors, name: "" });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      
      if (file.size > 5 * 1024 * 1024) {
        setValidationErrors({ ...validationErrors, profileImage: "File size must be less than 5MB" });
        return;
      }

      if (!file.type.startsWith("image/")) {
        setValidationErrors({ ...validationErrors, profileImage: "Please select an image file" });
        return;
      }

      setFormData({ ...formData, profileImage: file });
      const reader = new FileReader();
      reader.onload = (event) => {
        setPreviewImage(event.target.result);
      };
      reader.readAsDataURL(file);
      setValidationErrors({ ...validationErrors, profileImage: "" });
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = "Name is required";
    }

    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    const updateData = new FormData();
    updateData.append("name", formData.name);
    if (formData.profileImage) {
      updateData.append("profileImage", formData.profileImage);
    }

    dispatch(updateProfile(updateData))
      .then((result) => {
        if (result.payload) {
          onClose();
        }
      });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 w-full max-w-md shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Edit Profile</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Profile Image */}
          <div className="text-center">
            <div className="mb-4">
              {previewImage ? (
                <img
                  src={previewImage}
                  alt="Profile Preview"
                  className="w-32 h-32 rounded-full mx-auto object-cover border-2 border-gray-300"
                />




                
              ) : (
                <div className="w-32 h-32 rounded-full mx-auto bg-gray-200 flex items-center justify-center border-2 border-gray-300">
                  <i className="fa-solid fa-user text-gray-400 text-4xl"></i>
                </div>
              )}
            </div>

            <label className="block mb-2">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
              <span className="bg-blue-500 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-600 inline-block">
                <i className="fa-solid fa-camera mr-2"></i>
                Change Photo
              </span>
            </label>
           
            {validationErrors.profileImage && (
              <p className="text-red-500 text-sm mt-1">
                {validationErrors.profileImage}
              </p>
            )}
          </div>

          {/* Name */}
          <div>
            <label className="block text-gray-700 mb-2">Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={handleNameChange}
              placeholder="Enter your full name"
              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {validationErrors.name && (
              <p className="text-red-500 text-sm mt-1">{validationErrors.name}</p>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          {/* Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={status === "loading"}
              className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 disabled:bg-gray-400"
            >
              {status === "loading" ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileModal;
