import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout, fetchUser } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

export const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchUser()); 
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f6fa",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "20px",
          right: "30px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <button
          onClick={handleLogout}
          style={{
            padding: "8px 16px",
            border: "none",
            backgroundColor: "#e74c3c",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Log out
        </button>

        <img
          src={
            user?.profileImage
              ? `http://localhost:5000${user.profileImage}`
              : "https://cdn1.iconfinder.com/data/icons/user-pictures/100/male3-512.png"
          }
          alt="avatar"
           onClick={() => navigate("/profile")} 
          style={{ width: "40px", height: "40px", borderRadius: "50%" }}
        />
      </div>

      <h1 style={{ color: "#2c3e50", fontSize: "2.5rem" }}>
        Welcome, {user ? user.name : "Guest"} 
      </h1>
    </div>
  );
};
