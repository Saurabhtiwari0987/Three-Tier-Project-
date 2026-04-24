const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  getDashboard,
  toggleWishlist,
  getWishlist,
  getAllUsers,
} = require('../controllers/userController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

router.use(protect);
router.get('/dashboard', getDashboard);
router.put('/me', updateProfile);
router.get('/wishlist', getWishlist);
router.post('/wishlist/:courseId', toggleWishlist);
router.get('/all', restrictTo('admin'), getAllUsers);
router.get('/:id', getProfile);

module.exports = router;
