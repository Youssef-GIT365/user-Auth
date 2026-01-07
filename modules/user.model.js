import mongoose from "mongoose";
import validator from "validator";
const userschema = mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: [validator.isEmail, "field must be a valid email address"],
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["USER", "ADMIN", "MANGER"],
    default:"USER"
  },
  avatar:{
    type:String,
    default:'uploads/profile.jpeg'
  }
});
const users = mongoose.model("user", userschema);
export { users };
