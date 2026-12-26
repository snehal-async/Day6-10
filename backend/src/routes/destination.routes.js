import { Router } from 'express';
import {
  listDestinations,
  getDestination,
  addDestination,
  modifyDestination,
  removeDestination,
} from '../controllers/destination.controller.js';

const router = Router();

router.get('/', listDestinations);
router.get('/:id', getDestination);
router.post('/', addDestination);
router.put('/:id', modifyDestination);
router.delete('/:id', removeDestination);

export default router;
