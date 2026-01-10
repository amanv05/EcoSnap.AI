import ImageKit from "imagekit";

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY as string,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY as string,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT as string,
});

export const uploadOnImagekit = async (fileBuffer: Buffer, fileName: string) => {
  try {
    if (!fileBuffer) return null;

    const uploaded = await imagekit.upload({
      file: fileBuffer,         
      fileName,                
      folder: "/ecosnap_uploads",
    });

    return uploaded.url;
  } catch (error) {
    console.error("Error while uploading image:", error);
    return null;
  }
};
