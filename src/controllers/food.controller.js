import Food from "../models/Food.js";

import { Restaurant } from "../models/Restaurant.js";

export const getFoods = async (req, res) => {
  try {
    const foods = await Food.find().populate("categoryId").lean();

    return res.json(foods);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Erro ao buscar comidas",
    });
  }
};

export const createFood = async (req, res) => {
  try {
    const { name, price, restaurantName, categoryId, favorite } = req.body;

    const food = new Food({
      name,
      price,
      restaurantName,
      categoryId,
      favorite,
      photo: req.file?.path,
    });

    await food.save();

    return res.status(201).json(food);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao criar comida" });
  }
};
export const updateFood = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Food.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updated) {
      return res.status(404).json({ error: "Food not found" });
    }

    return res.json(updated);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const deleteFood = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Food.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Food not found" });
    }

    return res.json({
      message: "Food deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
