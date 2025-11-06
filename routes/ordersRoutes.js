import {Router} from 'express';
import ordersHandler from '../handlers/ordersHandler.js';
const router = Router();

router.post("/order", ordersHandler.post);

export default router;