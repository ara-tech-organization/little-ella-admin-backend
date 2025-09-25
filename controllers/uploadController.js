import File from "../models/File.js";
import { v2 as cloudinary } from "cloudinary";

// Upload File (you already have this)
export const uploadFile = async (req, res) => {
  try {
    const newFile = new File({
      url: req.file.path,          // Cloudinary URL
      public_id: req.file.filename,
      type: req.file.mimetype,
    });

    await newFile.save();
    res.json(newFile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all files (you already have this)
export const getFiles = async (req, res) => {
  try {
    const files = await File.find().sort({ uploadedAt: -1 });
    res.json(files);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔥 Delete File (NEW)
export const deleteFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ message: "File not found" });

    // delete from cloudinary
    await cloudinary.uploader.destroy(file.public_id, {
      resource_type: file.type.startsWith("video/") ? "video" : "image",
    });

    // delete from MongoDB
    await file.deleteOne();

    res.json({ message: "File deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
