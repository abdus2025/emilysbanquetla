import express from 'express';
import { submitReservation, getAllReservations, getReservationById, updateReservation, deleteReservation } from '../controller/reservationController.js';

const router = express.Router();

router.post('/api/reservation', submitReservation);
router.get('/api/reservations', getAllReservations);
router.get('/api/reservations/:id', getReservationById);
router.put('/api/reservations/:id', updateReservation);
router.delete('/api/reservations/:id', deleteReservation);

export default router;