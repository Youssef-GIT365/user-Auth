import express from "express";
import { Router } from "express";
const userrouter = Router();
import {
    getAllusers,
    register,
    login
} from '../controllers/users.controller.js'
userrouter.get("/", getAllusers);
userrouter.post("/register", register);
userrouter.post("/login", login);
export { userrouter };
