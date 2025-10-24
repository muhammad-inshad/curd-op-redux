import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import { userRegister,userLogin} from "../controller/authController.js";

const router=express.Router()

router.post("/register",userRegister)
router.post('/login',userLogin)

export default router