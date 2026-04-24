const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const User = require('../models/User');

// @desc  Enroll in a course (free or after payment)
// @route POST /api/enrollments
exports.enrollCourse = async (req, res, next) => {
  try {
    const { courseId, paymentId, amountPaid = 0 } = req.body;

    const course = await Course.findById(courseId);
    if (!course)
      return res.status(404).json({ success: false, message: 'Course not found' });

    const existing = await Enrollment.findOne({ user: req.user.id, course: courseId });
    if (existing)
      return res.status(409).json({ success: false, message: 'Already enrolled in this course' });

    // Build progress skeleton from course sections
    const progress = [];
    for (const section of course.sections) {
      for (const lesson of section.lessons) {
        progress.push({ lessonId: lesson._id, completed: false, watchedSeconds: 0 });
      }
    }

    const enrollment = await Enrollment.create({
      user: req.user.id,
      course: courseId,
      paymentId,
      amountPaid,
      progress,
    });

    // Update user enrolled courses & course student count
    await User.findByIdAndUpdate(req.user.id, { $addToSet: { enrolledCourses: courseId } });
    await Course.findByIdAndUpdate(courseId, { $inc: { totalStudents: 1 } });

    res.status(201).json({ success: true, enrollment });
  } catch (err) {
    next(err);
  }
};

// @desc  Get all enrollments for current user
// @route GET /api/enrollments/my
exports.getMyEnrollments = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find({ user: req.user.id })
      .populate('course', 'title thumbnail category level duration rating instructor')
      .sort('-lastAccessedAt');
    res.json({ success: true, enrollments });
  } catch (err) {
    next(err);
  }
};

// @desc  Get single enrollment (with progress)
// @route GET /api/enrollments/:id
exports.getEnrollment = async (req, res, next) => {
  try {
    const enrollment = await Enrollment.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).populate('course');

    if (!enrollment)
      return res.status(404).json({ success: false, message: 'Enrollment not found' });

    res.json({ success: true, enrollment });
  } catch (err) {
    next(err);
  }
};

// @desc  Update lesson progress
// @route PATCH /api/enrollments/:id/progress
exports.updateProgress = async (req, res, next) => {
  try {
    const { lessonId, watchedSeconds } = req.body;
    const enrollment = await Enrollment.findOne({ _id: req.params.id, user: req.user.id });

    if (!enrollment)
      return res.status(404).json({ success: false, message: 'Enrollment not found' });

    await enrollment.updateProgress(lessonId, watchedSeconds);
    res.json({ success: true, completionPercentage: enrollment.completionPercentage });
  } catch (err) {
    next(err);
  }
};

// @desc  Check if user is enrolled in a course
// @route GET /api/enrollments/check/:courseId
exports.checkEnrollment = async (req, res, next) => {
  try {
    const enrollment = await Enrollment.findOne({
      user: req.user.id,
      course: req.params.courseId,
    });
    res.json({ success: true, isEnrolled: !!enrollment, enrollment: enrollment || null });
  } catch (err) {
    next(err);
  }
};
