import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "little-ella",
    resource_type: "auto", // supports image, video, pdf etc
  },
});

const upload = multer({ storage });

export default upload;
