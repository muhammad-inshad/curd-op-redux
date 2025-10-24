import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  name: String,
  password: String
});


const admin = mongoose.model("Admin", adminSchema, "admin");
export default admin;
