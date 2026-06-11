import { adminAuth } from "../middleware/adminAuth.js";
import { Router } from "express";
import {
  createRestaurants,
  getRestaurants,
} from "../controllers/restaurant.controller.js";

const router = Router();

/**
 * @swagger
 * /restaurants:
 *   post:
 *     summary: Cria um novo restaurante
 *     tags:
 *       - Restaurants
 *     responses:
 *       201:
 *         description: Restaurante criado com sucesso
 */
router.post("/", adminAuth, createRestaurants);

/**
 * @swagger
 * /restaurants:
 *   get:
 *     summary: Lista todos os restaurantes
 *     tags:
 *       - Restaurants
 *     responses:
 *       200:
 *         description: Lista de restaurantes
 */
router.get("/", getRestaurants);

export default router;
