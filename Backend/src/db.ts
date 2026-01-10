import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config();

export const DBConnect = async() => {
    try {
    await mongoose.connect(process.env.DB_URL as string);
    } catch (e) {
        console.error("error while connecting database");
    }
}