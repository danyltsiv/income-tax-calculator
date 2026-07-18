import { Router } from 'express';
import multer from 'multer';
import { extractTagsFromXml } from '../controllers/income-tax-calculator.controller.js';

const router = Router();

// store file in memory (binary buffer)
const upload = multer({ storage: multer.memoryStorage() });

/**
 * @swagger
 * /api/calculations:
 *   post:
 *     summary: Upload XML file and get unique tag names
 *     consumes:
 *       - multipart/form-data
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Unique XML tag names
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 tags:
 *                   type: array
 *                   items:
 *                     type: string
 */
router.post('/calculations', upload.single('file'), extractTagsFromXml);

export default router;
