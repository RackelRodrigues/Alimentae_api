import { Restaurant } from "../models/Restaurant.js";

export const createRestaurants = async (req, res) => {
  try {
    const restaurants = req.body;

    const createdRestaurants = await Restaurant.insertMany(restaurants);

    return res.status(201).json(createdRestaurants);
  } catch (error) {
    return res.status(500).json({
      error: "Erro ao criar restaurantes",
    });
  }
};

export const getRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find();

    return res.json(
      restaurants.map((r) => ({
        id: r._id,
        name: r.name,
        categories: r.categories,
      })),
    );
  } catch (error) {
    return res.status(500).json({
      error: "Erro ao buscar restaurantes",
    });
  }
};
