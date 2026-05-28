import { uploadBufferToCloudinary } from "../config/cloudinary.js";

export const uploadFiles = async (files = [], folder) => {
  if (!files.length) return [];

  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    throw new Error("Cloudinary credentials are required for file uploads");
  }

  const uploads = await Promise.all(
    files.map((file) => uploadBufferToCloudinary(file.buffer, folder))
  );

  return uploads.map((item) => item.secure_url);
};
