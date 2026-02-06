import express from 'express';
import { createTicket, getTickets } from '../controllers/ticketController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(protect);

router.post('/', createTicket);
router.get('/', getTickets);

export default router;
