import { Category } from "../models/Category.js";

export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();

    return res.json(
      categories.map((category) => ({
        id: category._id,
        name: category.name,
        imageUrl: category.imageUrl,
      })),
    );
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar categorias" });
  }
};

export const getCategoryByName = async (req, res) => {
  try {
    const { name } = req.params;

    const category = await Category.findOne({
      name,
      imageUrl,
    });

    if (!category) {
      return res.status(404).json({
        error: "Categoria não encontrada",
      });
    }

    return res.json({
      id: category._id,
      name: category.name,
      imageUrl: category.imageUrl,
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

export const createCategories = async (req, res) => {
  try {
    const categories = req.body;

    const created = [];

    for (const item of categories) {
      const { name, imageUrl } = item;

      const exists = await Category.findOne({ name });

      if (exists) continue;

      const category = await Category.create({
        name,
        imageUrl,
      });

      created.push({
        id: category._id,
        name: category.name,
        imageUrl: category.imageUrl,
      });
    }

    return res.status(201).json(created);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: error.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Category.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updated) {
      return res.status(404).json({ error: "Category not found" });
    }

    return res.json(updated);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Category.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Category not found" });
    }

    return res.json({ message: "Category deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
