import express from "express";
import { uploadFile, getFiles, deleteFile } from "../controllers/uploadController.js";
import upload from "../middleware/multer.js"; // multer setup for Cloudinary

const router = express.Router();

router.post("/", upload.single("file"), uploadFile);
router.get("/", getFiles);
router.delete("/:id", deleteFile); // 👈 delete route

export default router;
