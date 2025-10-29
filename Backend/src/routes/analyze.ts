import { Router } from "express";
import { upload } from "../multer/upload.js";
import analyzeImage from "../controller/analyzeController.js";
const analyzeRouter =  Router();

analyzeRouter.post("/analyze", upload.single("image"), analyzeImage);

export default analyzeRouter;