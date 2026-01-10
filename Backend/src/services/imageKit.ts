import ImageKit from "imagekit";
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY as string,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY as string,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT as string,
});

export const uploadOnImagekit = async (localFilePath: string) => {
  try {
    if (!localFilePath) return null;

    const fileBuffer = fs.readFileSync(localFilePath);

    const uploaded = await imagekit.upload({
      file: fileBuffer,
      fileName: Date.now() + "_ecoSnap.jpg",
      folder: "/ecosnap_uploads",
    });

    return uploaded.url;
  } catch (error) {
    console.error("Error while uploading image:", error);
    return null;
  } finally {
    fs.unlinkSync(localFilePath);
  }
};
