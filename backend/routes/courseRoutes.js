const express = require('express');
const router = express.Router();
const {
  getCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  getCategories,
  getFeaturedCourses,
} = require('../controllers/courseController');
const { protect, restrictTo, optionalAuth } = require('../middleware/authMiddleware');

router.get('/', optionalAuth, getCourses);
router.get('/featured', getFeaturedCourses);
router.get('/categories', getCategories);
router.get('/:id', optionalAuth, getCourse);
router.post('/', protect, restrictTo('instructor', 'admin'), createCourse);
router.put('/:id', protect, restrictTo('instructor', 'admin'), updateCourse);
router.delete('/:id', protect, restrictTo('instructor', 'admin'), deleteCourse);

module.exports = router;
