import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import { DBConnect } from "./db.js";
const FRONTEND_URL = process.env.FRONTEND_URL;
import analyzeRouter from "./routes/analyze.js";



DBConnect();
const app = express();
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

const PORT = process.env.PORT;

app.use("/api/v1/image", analyzeRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})