import { Router } from 'express';
import { list, create, finalize } from '../controllers/propiedad.controller.js';

const router = Router();

router.get('/', list);
router.post('/', create);
router.patch('/:id/finalize', finalize);

export default router;
