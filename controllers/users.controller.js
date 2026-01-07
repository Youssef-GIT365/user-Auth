import { users } from "../modules/user.model.js";
import { asyncwrapper } from "../middlewarse/asyncwrapper.js";
import { SUCCES } from "../utils/httpstatustext.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const getAllusers = asyncwrapper(async (req, res, next) => {
  const user = await users.find().select("-password -__v");
  if (!user || user.length === 0) {
    const error = new Error("User not found");
    error.status = 404;
    return next(error);
  }

  res.json({ status: SUCCES, data: { user } });
});
const register = asyncwrapper(async (req, res) => {
  const { firstName, lastName, email, password, role } = req.body;
  const olduser = await users.findOne({ email: email });
  if (olduser) {
    return res.status(400).json({ msg: "user already exist" });
  }
  const hashedpassword = await bcrypt.hash(password, 10);
  const newuser = new users({
    firstName,
    lastName,
    email,
    password: hashedpassword,
    role,
  });
  await newuser.save();
  const token = jwt.sign(
    { userid: newuser._id, role: newuser.role },
    process.env.secret,
    {
      expiresIn: "30d",
    }
  );
  res
    .status(201)
    .json({ status: SUCCES, data: { course: newuser, token: token } });
});
const login = asyncwrapper(async (req, res) => {
  const { email, password } = req.body;
  if (!email && !password) {
    return res.status(400).json({ msg: "email and password are required" });
  }
  const user = await users.findOne({ email: email });
  const matchedpassword = bcrypt.compare(password, user.password);
  const token = jwt.sign(
    { userid: user._id, role: user.role },
    process.env.secret,
    {
      expiresIn: "30d",
    }
  );

  if (user && matchedpassword) {
    return res
      .status(201)
      .json({ status: SUCCES, data: { course: user, token: token } });
  } else {
  }
});
export { register, login, getAllusers };
