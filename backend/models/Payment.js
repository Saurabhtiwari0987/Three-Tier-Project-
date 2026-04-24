const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  plan: { type: String, enum: ['free', 'pro', 'enterprise', null] },
  stripeSessionId: { type: String },
  stripePaymentIntentId: { type: String },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'inr' },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending',
  },
  type: {
    type: String,
    enum: ['course_purchase', 'subscription'],
    required: true,
  },
  billingCycle: {
    type: String,
    enum: ['monthly', 'yearly', null],
    default: null,
  },
  receipt: { type: String },
  refundedAt: { type: Date },
  refundReason: { type: String },
  metadata: { type: mongoose.Schema.Types.Mixed },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Payment', paymentSchema);
