const mongoose = require('mongoose');

const LessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a lesson title']
  },
  videoUrl: {
    type: String,
    required: [true, 'Please add a video URL']
  },
  duration: {
    type: String, // e.g., "10:15" or "15 mins"
    required: [true, 'Please add a duration']
  }
});

const ModuleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a module title']
  },
  lessons: [LessonSchema]
});

const CourseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a course title']
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  price: {
    type: Number,
    required: [true, 'Please add a price']
  },
  thumbnail: {
    type: String, // Image URL
    required: [true, 'Please add a thumbnail URL']
  },
  instructorName: {
    type: String,
    required: [true, 'Please add an instructor name']
  },
  modules: [ModuleSchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('Course', CourseSchema);
