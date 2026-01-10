import express from "express";
import cors from "cors";
import { connectDB } from "./db.js";
const FRONTEND_URL = process.env.FRONTEND_URL;
import analyzeRouter from "./routes/analyze.js";

connectDB()
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

const app = express();
app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL || "*",
  credentials: true,
}));

app.use("/api/v1/image", analyzeRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "OK" });
});

export default app