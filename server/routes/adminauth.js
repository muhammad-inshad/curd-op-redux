import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import { adminLogin,addUser,deleteUser,getUsers,editUser,updateUser} from '../controller/admin.js';
import upload from '../middleware/upload.js';

const router=express.Router()

router.post("/login",adminLogin)
router.get("/getUsers",getUsers)
router.get("/getUser/:id",editUser)
router.put("/updateUser/:id", upload.single('profileImage'),updateUser)
router.delete("/deleteUser/:id",deleteUser)
router.post("/addUser", upload.single("profileImage"), addUser);
export default router