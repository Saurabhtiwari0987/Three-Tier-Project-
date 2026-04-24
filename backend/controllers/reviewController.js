const Review = require('../models/Review');
const Enrollment = require('../models/Enrollment');

// @desc  Get all reviews for a course
// @route GET /api/reviews/course/:courseId
exports.getCourseReviews = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const reviews = await Review.find({ course: req.params.courseId })
      .populate('user', 'name avatar avatarUrl')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await Review.countDocuments({ course: req.params.courseId });
    res.json({ success: true, total, reviews });
  } catch (err) {
    next(err);
  }
};

// @desc  Create review (must be enrolled)
// @route POST /api/reviews
exports.createReview = async (req, res, next) => {
  try {
    const { courseId, rating, title, comment } = req.body;

    const enrollment = await Enrollment.findOne({ user: req.user.id, course: courseId });
    if (!enrollment)
      return res.status(403).json({ success: false, message: 'You must be enrolled to review this course' });

    const existing = await Review.findOne({ user: req.user.id, course: courseId });
    if (existing)
      return res.status(409).json({ success: false, message: 'You have already reviewed this course' });

    const review = await Review.create({
      user: req.user.id,
      course: courseId,
      rating,
      title,
      comment,
      isVerifiedPurchase: enrollment.amountPaid > 0,
    });

    await review.populate('user', 'name avatar avatarUrl');
    res.status(201).json({ success: true, review });
  } catch (err) {
    next(err);
  }
};

// @desc  Update review
// @route PUT /api/reviews/:id
exports.updateReview = async (req, res, next) => {
  try {
    const review = await Review.findOne({ _id: req.params.id, user: req.user.id });
    if (!review)
      return res.status(404).json({ success: false, message: 'Review not found' });

    Object.assign(review, req.body);
    await review.save();
    res.json({ success: true, review });
  } catch (err) {
    next(err);
  }
};

// @desc  Delete review
// @route DELETE /api/reviews/:id
exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findOne({ _id: req.params.id, user: req.user.id });
    if (!review)
      return res.status(404).json({ success: false, message: 'Review not found' });
    await review.deleteOne();
    res.json({ success: true, message: 'Review deleted' });
  } catch (err) {
    next(err);
  }
};
