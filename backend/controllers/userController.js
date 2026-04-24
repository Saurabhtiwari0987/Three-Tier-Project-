const User = require('../models/User');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

// @desc  Get user profile
// @route GET /api/users/:id
exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
      .select('name avatar bio role socialLinks createdAt');
    if (!user)
      return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

// @desc  Update current user profile
// @route PUT /api/users/me
exports.updateProfile = async (req, res, next) => {
  try {
    const allowed = ['name', 'bio', 'avatar', 'socialLinks'];
    const updates = {};
    allowed.forEach(field => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });
    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true, runValidators: true });
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

// @desc  Get dashboard stats for current user
// @route GET /api/users/dashboard
exports.getDashboard = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find({ user: req.user.id })
      .populate('course', 'title thumbnail category level rating')
      .sort('-lastAccessedAt');

    const completed = enrollments.filter(e => e.status === 'completed').length;
    const inProgress = enrollments.filter(e => e.status === 'active' && e.completionPercentage > 0).length;
    const totalHours = enrollments.reduce((acc, e) => {
      const watched = e.progress.reduce((s, p) => s + p.watchedSeconds, 0);
      return acc + Math.floor(watched / 3600);
    }, 0);

    const user = await User.findById(req.user.id);

    res.json({
      success: true,
      stats: {
        totalEnrolled: enrollments.length,
        completed,
        inProgress,
        totalHoursLearned: totalHours,
        plan: user.plan,
        planExpiresAt: user.planExpiresAt,
      },
      recentEnrollments: enrollments.slice(0, 6),
    });
  } catch (err) {
    next(err);
  }
};

// @desc  Add/remove course from wishlist
// @route POST /api/users/wishlist/:courseId
exports.toggleWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    const courseId = req.params.courseId;
    const inWishlist = user.wishlist.includes(courseId);

    if (inWishlist) {
      user.wishlist = user.wishlist.filter(id => !id.equals(courseId));
    } else {
      user.wishlist.push(courseId);
    }

    await user.save();
    res.json({ success: true, inWishlist: !inWishlist, message: inWishlist ? 'Removed from wishlist' : 'Added to wishlist' });
  } catch (err) {
    next(err);
  }
};

// @desc  Get wishlist courses
// @route GET /api/users/wishlist
exports.getWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('wishlist', 'title thumbnail price originalPrice rating category level');
    res.json({ success: true, wishlist: user.wishlist });
  } catch (err) {
    next(err);
  }
};

// @desc  Admin - get all users
// @route GET /api/users (admin only)
exports.getAllUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const query = search ? { $or: [{ name: { $regex: search, $options: 'i' } }, { email: { $regex: search, $options: 'i' } }] } : {};
    const users = await User.find(query)
      .select('-password')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await User.countDocuments(query);
    res.json({ success: true, total, users });
  } catch (err) {
    next(err);
  }
};
