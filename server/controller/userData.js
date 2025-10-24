
import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const userData = (req, res) => {
       try {
    res.status(200).json({ user: req.user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}


export const userPhoto = async (req, res) => {
  try {

    if (!req.file) return res.status(400).json({ success: false, message: "No file uploaded" });

    const imagePath = `/uploads/${req.file.filename}`;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { profileImage: imagePath },
      { new: true }
    );

    res.json({ success: true, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Upload failed" });
  }
};


export const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id; // from authMiddleware
    const { name, email, password } = req.body;
    const updateData = {};

    if (name) updateData.name = name;
    if (email) updateData.email = email;

    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      updateData.password = hashed;
    }

    if (req.file) {
      updateData.profileImage = `/uploads/${req.file.filename}`;
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updateData, { new: true }).select("-password");

    res.json({ user: updatedUser });
  } catch (err) {
    console.error("Profile update error:", err);
    res.status(500).json({ message: "Server error" });
  }
};