import { Router } from 'express';
import { addData, getDataQueue, planPath, getPaths } from '../data/maars.js';
const router = Router();

router.get('/data', (req, res) => res.json(getDataQueue()));
router.get('/paths', (req, res) => res.json(getPaths()));
router.post('/data', (req, res) => res.status(201).json(addData(req.body)));
router.post('/path', (req, res) => res.status(201).json(planPath(req.body.goal)));

export default router;
