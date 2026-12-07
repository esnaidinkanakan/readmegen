import { Router } from 'express';
import { exportReadme } from '../controllers/export.controller.js';

const router = Router();

router.post('/', exportReadme);

export default router;
