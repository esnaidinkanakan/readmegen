import { Router } from 'express';
import templatesRoutes from './templates.routes.js';
import importRoutes from './import.routes.js';
import exportRoutes from './export.routes.js';

const router = Router();

router.get('/health', (req, res) => res.json({ status: 'ok', service: 'readmegen-api' }));
router.use('/templates', templatesRoutes);
router.use('/import', importRoutes);
router.use('/export', exportRoutes);

export default router;
