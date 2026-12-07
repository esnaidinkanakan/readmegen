import { Router } from 'express';
import { importPackageJson, importGithubRepo } from '../controllers/import.controller.js';
import { asyncHandler } from '../utils/httpError.js';

const router = Router();

router.post('/package', importPackageJson);
router.get('/github', asyncHandler(importGithubRepo));

export default router;
