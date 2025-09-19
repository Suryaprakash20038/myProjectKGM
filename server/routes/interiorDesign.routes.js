import express from "express";
import multer from "multer";
import { createDesign, getDesigns, getDesignsByCategory , updateDesign, deleteDesign } from "../controllers/interiorDesignController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.post("/", upload.single("image"), createDesign);
router.get("/", getDesigns);
router.get("/:category", getDesignsByCategory); 
router.put("/:id", upload.single("image"), updateDesign);
router.delete("/:id", deleteDesign);

export default router;
