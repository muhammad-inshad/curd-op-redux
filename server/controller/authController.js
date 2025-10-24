import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const userRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.status(201).json({ message: "User registered successfully", token});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const userLogin = async (req, res) => {
  try {
    let { email, password } = req.body;

    let findUser = await User.findOne({ email });
    if (!findUser) {
      return res.status(400).json({ message: "User not found" });
    }
 const isMatch = await bcrypt.compare(password, findUser.password);
    if (!isMatch)  {
      return res.status(400).json({ message: "Invalid credentials" });
    }


    const token = jwt.sign(
      { id: findUser._id, email: findUser.email }, 
      process.env.JWT_SECRET,
      { expiresIn: "1h" } 
    );

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: findUser._id,
        email: findUser.email,
        name: findUser.name,
        password:password
      },
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};