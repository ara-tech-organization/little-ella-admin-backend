import News from "../models/News.js";
import cloudinary from "../config/cloudinary.js";

export const getNews = async (req, res) => {
  try {
    const news = await News.find().sort({ createdAt: -1 });
    res.json(news);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
export const getNewsById = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: "News not found" });
    res.json(news);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
export const createNews = async (req, res) => {
  try {
    let uploadedImage;

    if (req.file?.path) {
      try {
        uploadedImage = await cloudinary.uploader.upload(req.file.path, {
          folder: "news",
        });
      } catch (err) {
        console.error("Cloudinary upload error:", err);
        return res.status(500).json({ message: "Cloudinary upload failed" });
      }
    }

    const newNews = new News({
      title: req.body.title,
      description: req.body.description,
      imageUrl: uploadedImage?.secure_url,
      public_id: uploadedImage?.public_id,
    });

    await newNews.save();
    res.json(newNews);
  } catch (err) {
    console.error("Create news error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const deleteNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: "Not found" });

    if (news.public_id) {
      await cloudinary.uploader.destroy(news.public_id);
    }

    await news.deleteOne();
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
