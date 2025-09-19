import InteriorDesign from "../models/InteriorDesign.js";

export const createDesign = async (req, res) => {
  try {
    const { title, description, category, price } = req.body; // ✅ include price
    const image = req.file ? req.file.filename : null;

    const newDesign = new InteriorDesign({
      title,
      description,
      category,
      price,   // ✅ save price
      image,
    });
    await newDesign.save();

    res.status(201).json(newDesign);
  } catch (error) {
    console.error("❌ Create Design Error:", error);
    res
      .status(500)
      .json({ message: "Error creating design", error: error.message });
  }
};

export const getDesignsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const designs = await InteriorDesign.find({ category });
    res.json(designs);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch designs", error: err.message });
  }
};


export const getDesigns = async (req, res) => {
  try {
    const designs = await InteriorDesign.find();
    res.json(designs);
  } catch (error) {
    res.status(500).json({ message: "Error fetching designs", error });
  }
};

export const updateDesign = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category, price } = req.body; 
    const image = req.file ? req.file.filename : req.body.image;

    const updatedDesign = await InteriorDesign.findByIdAndUpdate(
      id,
      { title, description, category, price, image }, 
      { new: true }
    );

    if (!updatedDesign)
      return res.status(404).json({ message: "Design not found" });

    res.json(updatedDesign);
  } catch (error) {
    res.status(500).json({ message: "Error updating design", error });
  }
};

export const deleteDesign = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await InteriorDesign.findByIdAndDelete(id);

    if (!deleted)
      return res.status(404).json({ message: "Design not found" });

    res.json({ message: "Design deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting design", error });
  }
};
