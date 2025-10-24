import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.js";
import cors from "cors";
import { userData,userPhoto,updateProfile } from './controller/userData.js';
import { authMiddleware } from './middleware/jwtauth.js';
import upload from './middleware/upload.js';
import path from "path";
import adminauth from './routes/adminauth.js'
dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/admin",adminauth)
app.put("/api/user/updateProfile", authMiddleware, upload.single("profileImage"), updateProfile);
app.get('/api/user/profile', authMiddleware, userData); 
app.post('/api/user/upload', authMiddleware, upload.single("profileImage"), userPhoto)
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

const PORT = process.env.PORT ;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
