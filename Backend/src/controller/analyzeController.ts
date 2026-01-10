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


    const imageUrl = await uploadOnImagekit(localFile);
    if (!imageUrl) {
      return res.status(500).json({ message: "Error uploading image to ImageKit" });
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
