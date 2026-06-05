import { useDispatch, useSelector } from "react-redux";

import { useEffect, useState } from "react";
import { updateProfile, loadUser } from "../features/auth/authSlice";


const Profile = () => {

  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);

  const [name, setName] = useState(user?.name || "");

  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    if (image) {
      formData.append('profileImage', image)
    }

    dispatch(updateProfile(formData)).then(() => {
      dispatch(loadUser())
    });

  }

  useEffect(() => {
    if (user) {
      setName(user.name)
    }
  }, [user])

  return (
    <div className="page page--profile">
      <h2 className="page-title">Profile</h2>

      {user?.profileImage && (
        <img
          src={`http://localhost:5000${user.profileImage}`}
          width="120"
          className="avatar"
        />
      )}

      <form className="form" onSubmit={handleSubmit}>
        <input
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="input"
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button className="button button--primary" type="submit">Update</button>
      </form>
    </div>
  )

}

export default Profile
