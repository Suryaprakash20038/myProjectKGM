
import mongoose from "mongoose";

const designSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: { 
    type: String, 
    enum: ["Bedroom", "Hall", "Kitchen", "Open Space", "Modern Office"], 
    required: true 
  },
  image: String,
  price: Number
}, { timestamps: true });

export default mongoose.model("InteriorDesign", designSchema);
