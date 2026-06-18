const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllUsers,
  getAllEnrollments,
  updateUserRole
} = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { admin } = require('../middleware/admin');

router.get('/stats', protect, admin, getDashboardStats);
router.get('/users', protect, admin, getAllUsers);
router.put('/users/:id', protect, admin, updateUserRole);
router.get('/enrollments', protect, admin, getAllEnrollments);

module.exports = router;
