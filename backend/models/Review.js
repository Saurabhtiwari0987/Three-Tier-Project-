const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  title: { type: String, maxlength: 120 },
  comment: { type: String, required: true, maxlength: 1000 },
  helpful: { type: Number, default: 0 },
  isVerifiedPurchase: { type: Boolean, default: false },
}, {
  timestamps: true,
});

reviewSchema.index({ user: 1, course: 1 }, { unique: true });

// After saving a review, update course rating
reviewSchema.post('save', async function () {
  const Course = mongoose.model('Course');
  const reviews = await mongoose.model('Review').find({ course: this.course });
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  await Course.findByIdAndUpdate(this.course, {
    rating: Math.round(avg * 10) / 10,
    totalReviews: reviews.length,
  });
});

module.exports = mongoose.model('Review', reviewSchema);
