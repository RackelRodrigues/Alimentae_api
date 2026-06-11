import { Router } from "express";
import {
  getFoods,
  createFood,
  updateFood,
  deleteFood,
} from "../controllers/food.controller.js";
import multer from "multer";
import { upload } from "../middleware/upload.js";
import { adminAuth } from "../middleware/adminAuth.js";

const router = Router();

/**
 * @swagger
 * /foods:
 *   get:
 *     summary: Lista todas as comidas
 *     tags:
 *       - Foods
 *     responses:
 *       200:
 *         description: Lista de comidas
 */
router.get("/", getFoods);

/**
 * @openapi
 * /foods:
 *   post:
 *     summary: Cria uma comida (uso interno)
 *     tags:
 *       - Foods
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               restaurantName:
 *                 type: string
 *               categoryId:
 *                 type: string
 *               favorite:
 *                 type: boolean
 *             required:
 *               - name
 *               - price
 *               - restaurantName
 *               - categoryId
 *     responses:
 *       201:
 *         description: Comida criada
 */
router.post("/", adminAuth, upload.single("photo"), createFood);

/**
 * @openapi
 * /foods:
 *   put:
 *     summary: Edita uma comida (uso interno)
 *     tags:
 *       - Foods
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               restaurantName:
 *                 type: string
 *               categoryId:
 *                 type: string
 *               favorite:
 *                 type: boolean
 *             required:
 *               - name
 *               - price
 *               - restaurantName
 *               - categoryId
 *     responses:
 *       201:
 *         description: Comida atualizada
 */

router.put("/:id", adminAuth, updateFood);

/**
 * @openapi
 * /foods:
 *   delete:
 *     summary: deleta uma comida (uso interno)
 *     tags:
 *       - Foods
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               restaurantName:
 *                 type: string
 *               categoryId:
 *                 type: string
 *               favorite:
 *                 type: boolean
 *             required:
 *               - name
 *               - price
 *               - restaurantName
 *               - categoryId
 *     responses:
 *       201:
 *         description: Comida deletada
 */
router.delete("/:id", adminAuth, deleteFood);

export default router;
