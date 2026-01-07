import express from "express";
import { Router } from "express";
const router = Router();
import {
  getcourse,
  Editcourse,
  Addcourse,
  Deletecourse,
  getAllCourse,
} from "../controllers/couurses.controllers.js";
import { body, validationResult } from "express-validator";
import Auth from "../middlewarse/Auth.js";
import allowedTo from "../middlewarse/allowedTo.js";
router.get("/:id", getcourse);
router.get("/", getAllCourse);
router.post("/", Addcourse);

router.patch("/:id", Editcourse);

router.delete("/:id",Auth,allowedTo("ADMIN","MANGER"), Deletecourse);

export { router };
