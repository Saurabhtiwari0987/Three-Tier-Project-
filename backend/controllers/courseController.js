const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

// @desc  Get all courses (with filters, pagination, search)
// @route GET /api/courses
exports.getCourses = async (req, res, next) => {
  try {
    const {
      category, level, featured, search,
      page = 1, limit = 12, sort = '-totalStudents',
      minPrice, maxPrice,
    } = req.query;

    const query = { isPublished: true };

    if (category) query.category = category;
    if (level && level !== 'All') query.level = { $in: [level, 'All Levels'] };
    if (featured === 'true') query.isFeatured = true;
    if (search) query.$text = { $search: search };
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const sortMap = {
      'price_asc': 'price',
      'price_desc': '-price',
      'rating': '-rating',
      'newest': '-createdAt',
      'popular': '-totalStudents',
    };
    const sortQuery = sortMap[sort] || sort;

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Course.countDocuments(query);
    const courses = await Course.find(query)
      .populate('instructor', 'name avatar')
      .sort(sortQuery)
      .skip(skip)
      .limit(Number(limit))
      .select('-sections');

    res.json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      courses,
    });
  } catch (err) {
    next(err);
  }
};

// @desc  Get single course by ID or slug
// @route GET /api/courses/:id
exports.getCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = id.match(/^[0-9a-fA-F]{24}$/)
      ? { _id: id }
      : { slug: id };

    const course = await Course.findOne({ ...query, isPublished: true })
      .populate('instructor', 'name avatar bio socialLinks');

    if (!course)
      return res.status(404).json({ success: false, message: 'Course not found' });

    // Hide video URLs for non-enrolled users (only show free lessons)
    let isEnrolled = false;
    if (req.user) {
      const enrollment = await Enrollment.findOne({ user: req.user.id, course: course._id });
      isEnrolled = !!enrollment;
    }

    if (!isEnrolled) {
      course.sections = course.sections.map(section => ({
        ...section.toObject(),
        lessons: section.lessons.map(lesson => ({
          ...lesson.toObject(),
          videoUrl: lesson.isFree ? lesson.videoUrl : null,
        })),
      }));
    }

    res.json({ success: true, course, isEnrolled });
  } catch (err) {
    next(err);
  }
};

// @desc  Create course
// @route POST /api/courses
exports.createCourse = async (req, res, next) => {
  try {
    const course = await Course.create({ ...req.body, instructor: req.user.id });
    res.status(201).json({ success: true, course });
  } catch (err) {
    next(err);
  }
};

// @desc  Update course
// @route PUT /api/courses/:id
exports.updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course)
      return res.status(404).json({ success: false, message: 'Course not found' });

    if (!course.instructor.equals(req.user.id) && req.user.role !== 'admin')
      return res.status(403).json({ success: false, message: 'Not authorized' });

    Object.assign(course, req.body, { lastUpdated: new Date() });
    await course.save();
    res.json({ success: true, course });
  } catch (err) {
    next(err);
  }
};

// @desc  Delete course
// @route DELETE /api/courses/:id
exports.deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course)
      return res.status(404).json({ success: false, message: 'Course not found' });

    if (!course.instructor.equals(req.user.id) && req.user.role !== 'admin')
      return res.status(403).json({ success: false, message: 'Not authorized' });

    await course.deleteOne();
    res.json({ success: true, message: 'Course deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// @desc  Get course categories with count
// @route GET /api/courses/categories
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Course.aggregate([
      { $match: { isPublished: true } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    res.json({ success: true, categories });
  } catch (err) {
    next(err);
  }
};

// @desc  Get featured courses
// @route GET /api/courses/featured
exports.getFeaturedCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ isPublished: true, isFeatured: true })
      .populate('instructor', 'name avatar')
      .limit(6)
      .select('-sections');
    res.json({ success: true, courses });
  } catch (err) {
    next(err);
  }
};
