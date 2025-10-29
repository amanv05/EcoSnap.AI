import mongoose from "mongoose";

const analyzeSchema = new mongoose.Schema({
    objectName: { type: String, required: true },
    category: { type: String, required: true },
    isRecyclable: { type: Boolean, required: true },
    tip: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
})

export const analyzeModel = mongoose.model("Analyze", analyzeSchema);