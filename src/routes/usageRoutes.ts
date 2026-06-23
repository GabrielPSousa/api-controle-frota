import { Router } from 'express';
import { UsageController } from '../controllers';

const router = Router();
const controller = new UsageController();

router.get('/', (req, res) => controller.findAll(req, res));
router.get('/:id', (req, res) => controller.findById(req, res));
router.post('/', (req, res) => controller.start(req, res));
router.patch('/:id/finish', (req, res) => controller.finish(req, res));

export default router;
