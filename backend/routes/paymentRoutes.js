const express = require('express');
const router = express.Router();
const {
  createCourseCheckout,
  createSubscriptionCheckout,
  stripeWebhook,
  getPaymentHistory,
} = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

// Webhook must use raw body - handled in server.js middleware
router.post('/webhook', stripeWebhook);

router.use(protect);
router.post('/checkout/course', createCourseCheckout);
router.post('/checkout/subscription', createSubscriptionCheckout);
router.get('/history', getPaymentHistory);

module.exports = router;
