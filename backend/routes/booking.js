const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createBooking,
  getUserBookings,
  getBookingDetails,
  updateBooking,
  cancelBooking,
  createPaymentIntent,
  confirmPayment
} = require('../controllers/bookingController');

// All booking routes require authentication
router.post('/', auth, createBooking);
router.get('/', auth, getUserBookings);
router.get('/:id', auth, getBookingDetails);
router.put('/:id', auth, updateBooking);
router.delete('/:id', auth, cancelBooking);

// Payment routes
router.post('/payment/create-intent', auth, createPaymentIntent);
router.post('/payment/confirm', auth, confirmPayment);

module.exports = router;
