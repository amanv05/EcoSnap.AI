import { type Request, type Response } from "express";
import classifyImage from "../services/classifyImage.js";
import tipsGenerate from "../services/tipService.js";
import { analyzeModel } from "../model/analyzeData.js";
import { uploadOnImagekit } from "../services/imageKit.js";

const analyzeImage = async (req: Request, res: Response) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: "Image not provided" });
    }

    const imageUrl = await uploadOnImagekit(
      file.buffer,
      `${Date.now()}-${file.originalname}`
    );

    if (!imageUrl) {
      return res.status(500).json({ message: "Error uploading image" });
    }

    const objectName = await classifyImage(imageUrl);
    if (!objectName) {
      return res.status(400).json({ message: "Error classifying image" });
    }

    const result = await tipsGenerate(objectName);
    if (!result) {
      return res.status(400).json({ message: "Error generating tips" });
    }

    const analyzedData = await analyzeModel.create({
      category: result.category,
      objectName,
      isRecyclable: result.isRecyclable,
      tip: result.recyclingTip,
      imageUrl,
      createdAt: new Date(),
    });

    return res.status(201).json({ analyzedData });
  } catch (error) {
    console.error("Error while analyzing image:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export default analyzeImage;
