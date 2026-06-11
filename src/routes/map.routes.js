import { Router } from "express";
import { getMapData } from "../controllers/map.controller.js";

const router = Router();

/**
 * @swagger
 * /map/geocode:
 *   get:
 *     summary: Busca a localização com base no CEP
 *     tags:
 *       - Map
 *     parameters:
 *       - name: cep
 *         in: query
 *         description: CEP para busca de localização
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Localização encontrada
 */

router.get("/", getMapData);

export default router;
