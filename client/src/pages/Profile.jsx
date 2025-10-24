import React, { useEffect, useState, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchUser, setUser, logout } from "../features/auth/authSlice";
import { toast } from 'react-toastify';
import {useNavigate} from 'react-router-dom'

const Profile = () => {
  let navigate=useNavigate()
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);

  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [edit, setEdit] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    profileImage: null,
  });

  useEffect(() => {
    dispatch(fetchUser());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        password: "",
        confirmPassword: "",
        profileImage: null,
      });
      setPreview(user.profileImage ? `http://localhost:5000${user.profileImage}` : null);
    }
  }, [user]);

   const handlinglogout = () => {
  dispatch(logout());
  navigate('/');
};

  

  const handleImageClick = () => fileInputRef.current.click();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFormData((prev) => ({ ...prev, profileImage: file }));

    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password && formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      if (formData.password) data.append("password", formData.password);
      if (formData.profileImage) data.append("profileImage", formData.profileImage);

      const res = await fetch("http://localhost:5000/api/user/updateProfile", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: data,
      });

      const updated = await res.json();
      if (!res.ok) throw new Error(updated.message || "Update failed");

      dispatch(setUser(updated.user));
      setEdit(false);
      toast.success("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>No user found</p>;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
    
      <div className="min-w-6/12 min-h-11/12 h-auto bg-white rounded-lg shadow-xl p-6">
<button className="w-20 py-2 bg-red-700 rounded-xl text-amber-100 hover:bg-red-400 transition mb-4 " onClick={handlinglogout}>logout</button>
        <button
          onClick={() => setEdit((prev) => !prev)}
          className="w-20 ml-2 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition mb-4"
        >
          {edit ? "Cancel" : "Edit"}
        </button>


        {edit && (
          <form
            onSubmit={handleSubmit}
            className="bg-white p-4 rounded-lg shadow mb-4 flex flex-col gap-2"
          >
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="p-2 border rounded"
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="p-2 border rounded"
              required
            />

            <input
              type="password"
              placeholder="New Password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="p-2 border rounded"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="p-2 border rounded"
            />

            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="p-2 border rounded"
            />

            <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
              Save Changes
            </button>
          </form>
        )}


        <div className="flex justify-center mb-4">
          <div
            className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center cursor-pointer"
            onClick={handleImageClick}
          >
            <img
              src={preview || "https://cdn1.iconfinder.com/data/icons/user-pictures/100/male3-512.png"}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover"
            />
          </div>
        
        </div>

      
        <div className="text-center space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-600">Name:</label>
            <p className="text-lg font-semibold text-gray-800">{user.name}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600">Email:</label>
            <p className="text-lg font-semibold text-gray-800">{user.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
