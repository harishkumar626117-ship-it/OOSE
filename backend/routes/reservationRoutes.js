import express from 'express';
import {
  createReservation,
  getMyReservations,
  cancelReservation,
  getReservations,
} from '../controllers/reservationController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, createReservation).get(protect, admin, getReservations);
router.route('/my-reservations').get(protect, getMyReservations);
router.route('/:id/cancel').put(protect, cancelReservation);

export default router;
