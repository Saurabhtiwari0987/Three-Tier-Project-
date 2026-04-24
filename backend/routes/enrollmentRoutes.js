const express = require('express');
const router = express.Router();
const {
  enrollCourse,
  getMyEnrollments,
  getEnrollment,
  updateProgress,
  checkEnrollment,
} = require('../controllers/enrollmentController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);
router.post('/', enrollCourse);
router.get('/my', getMyEnrollments);
router.get('/check/:courseId', checkEnrollment);
router.get('/:id', getEnrollment);
router.patch('/:id/progress', updateProgress);

module.exports = router;
