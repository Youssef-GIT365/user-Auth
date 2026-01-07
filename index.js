import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
// استيراد الـ Routes
import { router } from "./routes/routes.js";
import { userrouter } from "./routes/userroutes.js";
import { ERROR } from "./utils/httpstatustext.js";

const app = express();
dotenv.config();
mongoose
  .connect(process.env.Mongo_url)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

app.use(cors());
app.use(express.json());
app.use("/api/users", userrouter);
app.use("/api/courses", router);
app.use("/uploads", express.static(path.join(__dirname,'uploads')));

app.use((req, res, next) => {
  res.status(404).json({ status: ERROR, data: { message: "route not found" } });
});

app.use((err, req, res, next) => {
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    status: ERROR,
    message: err.message || "Internal Server Error",
  });
});

const PORT = process.env.port || 5001;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
