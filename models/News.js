import mongoose from "mongoose";

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String },
  public_id: { type: String }, // Cloudinary public ID
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("News", newsSchema);
