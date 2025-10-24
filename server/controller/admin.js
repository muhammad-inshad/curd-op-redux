import admin from "../models/admin.js";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import bcrypt from "bcryptjs";



export const adminLogin = async (req, res) => {
  try {
    const { name, password } = req.body;
    console.log("Frontend sent:", name, password);

    const Admin = await admin.findOne({name});
    console.log("MongoDB found:", Admin);

    if(Admin.password!=password){
           return res.status(401).json({ message: "Invalid name or password" });
    }

    if (!Admin) {
      return res.status(401).json({ message: "Invalid name or password" });
    }

     const token = jwt.sign(
      { id: Admin._id, name: Admin.name }, 
      process.env.JWT_SECRET || "mysecretkey", 
      { expiresIn: "1h" } 
    );

    res.json({ message: "Login successful", Admin,token});
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const getUsers=async(req,res)=>{
       const users = await User.find();
  res.json(users);
}

export const editUser=async(req,res)=>{
     const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
}

export const updateUser=async (req,res)=>{
   
const updateData = { name: req.body.name, email: req.body.email };
  if (req.file) {
    updateData.profileImage = `/uploads/${req.file.filename}`;
  }
  const updatedUser = await User.findByIdAndUpdate(req.params.id, updateData, { new: true });
  res.json(updatedUser);
}

export const deleteUser=async (req,res)=>{
      let id=req.params.id
   const user = await User.findByIdAndDelete(id);
    if (!user) return res.status(404).json({ message: "User not found" });
   res.json({message:"User deleted successfully"})
}

export const addUser = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;
    console.log(name, email, password, confirmPassword,req.file);

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      profileImage: req.file ? `/uploads/${req.file.filename}` : null,
    });

    await newUser.save();
    res.status(201).json(newUser);
  } catch (err) {
    console.error("Add user error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
