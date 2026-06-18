const express = require('express');
const router = express.Router();
const {
  getCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  addModule,
  deleteModule,
  addLesson,
  deleteLesson
} = require('../controllers/courseController');
const { protect } = require('../middleware/auth');
const { admin } = require('../middleware/admin');

// Public routes
router.get('/', getCourses);
router.get('/:id', getCourse);

// Admin-only course management routes
router.post('/', protect, admin, createCourse);
router.put('/:id', protect, admin, updateCourse);
router.delete('/:id', protect, admin, deleteCourse);

// Admin-only module & lesson management routes
router.post('/:id/modules', protect, admin, addModule);
router.delete('/:id/modules/:moduleId', protect, admin, deleteModule);
router.post('/:id/modules/:moduleId/lessons', protect, admin, addLesson);
router.delete('/:id/modules/:moduleId/lessons/:lessonId', protect, admin, deleteLesson);

module.exports = router;
