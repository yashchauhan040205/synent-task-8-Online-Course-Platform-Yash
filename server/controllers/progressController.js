const Progress = require('../models/Progress');
const Course = require('../models/Course');
const User = require('../models/User');

// @desc    Get course progress for a user
// @route   GET /api/progress/:courseId
// @access  Private
exports.getProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const courseId = req.params.courseId;

    // Check if user is enrolled in this course
    const user = await User.findById(userId);
    if (!user.enrolledCourses.includes(courseId)) {
      return res.status(403).json({ success: false, message: 'You are not enrolled in this course' });
    }

    // Find or create progress entry
    let progress = await Progress.findOne({ userId, courseId });
    if (!progress) {
      progress = await Progress.create({
        userId,
        courseId,
        completedLessons: [],
        percentage: 0
      });
    }

    res.status(200).json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Mark a lesson as complete or incomplete and recalculate progress %
// @route   PUT /api/progress/:courseId
// @access  Private
exports.updateProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const courseId = req.params.courseId;
    const { lessonId, isCompleted } = req.body;

    // Verify course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    // Check if user is enrolled
    const user = await User.findById(userId);
    if (!user.enrolledCourses.includes(courseId)) {
      return res.status(403).json({ success: false, message: 'You are not enrolled in this course' });
    }

    // Find progress entry
    let progress = await Progress.findOne({ userId, courseId });
    if (!progress) {
      progress = new Progress({
        userId,
        courseId,
        completedLessons: [],
        percentage: 0
      });
    }

    // Count total lessons in course
    let totalLessonsCount = 0;
    course.modules.forEach(mod => {
      totalLessonsCount += mod.lessons.length;
    });

    if (totalLessonsCount === 0) {
      return res.status(400).json({ success: false, message: 'Course has no lessons yet' });
    }

    // Update completedLessons list
    const lessonIndex = progress.completedLessons.indexOf(lessonId);

    if (isCompleted) {
      if (lessonIndex === -1) {
        progress.completedLessons.push(lessonId);
      }
    } else {
      if (lessonIndex !== -1) {
        progress.completedLessons.splice(lessonIndex, 1);
      }
    }

    // Calculate percentage
    progress.percentage = Math.round((progress.completedLessons.length / totalLessonsCount) * 100);

    await progress.save();

    res.status(200).json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
