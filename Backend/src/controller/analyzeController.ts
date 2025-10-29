import fs from "fs";
import { type Request, type Response } from "express";
import classifyImage from "../services/classifyImage.js";
import tipsGenerate from "../services/tipService.js";
import { analyzeModel } from "../model/analyzeData.js";
import { uploadOnImagekit } from "../services/imageKit.js";

const analyzeImage = async (req: Request, res: Response) => {
  try {
    const localFile = req.file?.path;

    if (!localFile) {
      return res.status(400).json({ message: "Image not provided" });
    }

    // ☁️ Step 1: Upload image to ImageKit first
    const imageUrl = await uploadOnImagekit(localFile);
    if (!imageUrl) {
      return res.status(500).json({ message: "Error uploading image to ImageKit" });
    }

    // 🧠 Step 2: Classify image using the uploaded URL
    const objectName = await classifyImage(imageUrl);
    if (!objectName) {
      return res.status(400).json({ message: "Error classifying image" });
    }

    // 💡 Step 3: Generate recycling tips using the object name
    const result = await tipsGenerate(objectName);
    if (!result) {
      return res.status(400).json({ message: "Error generating tips" });
    }

    // 🗄️ Step 4: Save analysis data in MongoDB
    const analyzedData = await analyzeModel.create({
      category: result.category,
      objectName,
      isRecyclable: result.isRecyclable,
      tip: result.recyclingTip,
      imageUrl, // hosted on ImageKit
      createdAt: new Date(),
    });

    return res.status(201).json({ analyzedData });
  } catch (e) {
    console.error("Error while analyzing image:", e);
    if (req.file?.path) {
      try {
        fs.unlinkSync(req.file.path);
      } catch {}
    }
    res.status(500).json({ message: "Internal server error" });
  }
};

export default analyzeImage;
