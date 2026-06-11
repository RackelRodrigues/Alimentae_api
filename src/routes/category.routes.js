import { Router } from "express";
import {
  getCategories,
  updateCategory,
  deleteCategory,
  createCategories,
} from "../controllers/category.controller.js";
import { adminAuth } from "../middleware/adminAuth.js";

const router = Router();

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Lista todas as categorias
 *     tags:
 *       - Categories
 *     responses:
 *       200:
 *         description: Lista de categorias
 */
router.get("/", getCategories);

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Cria uma categoria
 *     tags:
 *       - Categories
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: pizza
 *     responses:
 *       201:
 *         description: Categoria criada
 */
router.post("/", adminAuth, createCategories);

/**
 * @swagger
 * /categories:
 *   put:
 *     summary: edita uma categoria
 *     tags:
 *       - Categories
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: pizza
 *     responses:
 *       201:
 *         description: Categoria atualizada
 */
router.put("/:id", adminAuth, updateCategory);

/**
 * @openapi
 * /categories:
 *   delete:
 *     summary: deleta uma categoria
 *     tags:
 *       - Categories
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: pizza
 *     responses:
 *       201:
 *         description: Categoria deletada
 */
router.delete("/:id", adminAuth, deleteCategory);

export default router;
