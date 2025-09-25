import express from "express";
import multer from "multer";
import { getNews,getNewsById, createNews, deleteNews } from "../controllers/newsController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" }); // temp storage

router.get("/", getNews);
router.post("/", upload.single("image"), createNews);
router.get("/:id", getNewsById);
router.delete("/:id", deleteNews);

export default router;
