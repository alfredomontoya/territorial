import { Router } from 'express';
import { list, getById, create, update, remove, activate } from '../controllers/persona.controller.js';

const router = Router();

router.get('/', list);
router.get('/:id', getById);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);
router.patch('/:id/activate', activate);

export default router;
