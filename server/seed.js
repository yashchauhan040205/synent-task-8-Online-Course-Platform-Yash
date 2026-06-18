const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');
const Progress = require('./models/Progress');

dotenv.config();

const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/learnhub');
    console.log('MongoDB Connected for Seeding...');

    // Clear old data
    await User.deleteMany();
    await Course.deleteMany();
    await Enrollment.deleteMany();
    await Progress.deleteMany();
    console.log('Cleared database...');

    // Create default users (Mongoose presave hooks will hash passwords)
    const admin = await User.create({
      name: 'LearnHub Admin',
      email: 'admin@learnhub.com',
      password: 'adminpassword',
      role: 'admin',
      isVerified: true
    });

    const student = await User.create({
      name: 'Yash Student',
      email: 'student@learnhub.com',
      password: 'studentpassword',
      role: 'user',
      isVerified: true
    });

    console.log('Users Seeded:');
    console.log(`- Admin: admin@learnhub.com / adminpassword`);
    console.log(`- Student: student@learnhub.com / studentpassword`);

    // Create courses with modules and lessons
    const courses = [
      {
        title: 'Complete Web Development Bootcamp',
        description: 'Become a full-stack web developer from scratch. Learn HTML, CSS, Javascript, Node, React, and MongoDB with clean design principles and hands-on projects.',
        price: 499,
        thumbnail: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=600&auto=format&fit=crop&q=80',
        instructorName: 'Dr. Angela Yu',
        modules: [
          {
            title: 'HTML 5 Basics',
            lessons: [
              {
                title: 'Introduction to Web Development & HTML Boilerplate',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '5 mins'
              },
              {
                title: 'HTML Structure: Headings, Paragraphs, and Text Formatting',
                videoUrl: 'https://www.w3schools.com/html/movie.mp4',
                duration: '8 mins'
              }
            ]
          },
          {
            title: 'Styling with CSS 3',
            lessons: [
              {
                title: 'CSS Selectors, Colors, and the Box Model',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '12 mins'
              },
              {
                title: 'Flexbox and Responsive Grid Layouts',
                videoUrl: 'https://www.w3schools.com/html/movie.mp4',
                duration: '15 mins'
              }
            ]
          }
        ]
      },
      {
        title: 'React - The Complete Guide (with Redux & Next.js)',
        description: 'Dive in deep and learn React.js from scratch. We cover Context API, Redux, React Hooks, Router, Next.js, and how to build beautiful modern UI components.',
        price: 699,
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&auto=format&fit=crop&q=80',
        instructorName: 'Maximilian Schwarzmüller',
        modules: [
          {
            title: 'React Core Concepts',
            lessons: [
              {
                title: 'What is React? Single Page Apps Explained',
                videoUrl: 'https://www.w3schools.com/html/movie.mp4',
                duration: '10 mins'
              },
              {
                title: 'Creating and Reusing Functional Components',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '14 mins'
              }
            ]
          },
          {
            title: 'State & Event Handling',
            lessons: [
              {
                title: 'Understanding React State and the useState Hook',
                videoUrl: 'https://www.w3schools.com/html/movie.mp4',
                duration: '18 mins'
              }
            ]
          }
        ]
      },
      {
        title: 'Mastering Node.js & Express API Development',
        description: 'Learn to build powerful, secure, and fast backend RESTful APIs using Node.js, Express, and MongoDB. Secure them with JWT and connect with payment processors.',
        price: 599,
        thumbnail: 'https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=600&auto=format&fit=crop&q=80',
        instructorName: 'Jonas Schmedtmann',
        modules: [
          {
            title: 'Node.js Internals',
            lessons: [
              {
                title: 'Understanding Node.js Architecture, Event Loop & V8 Engine',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '9 mins'
              }
            ]
          },
          {
            title: 'Express Server & Routes',
            lessons: [
              {
                title: 'Setting up an Express Server, Routing, and CORS Config',
                videoUrl: 'https://www.w3schools.com/html/movie.mp4',
                duration: '12 mins'
              },
              {
                title: 'Creating and Hooking Custom Middleware Functions',
                videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
                duration: '16 mins'
              }
            ]
          }
        ]
      }
    ];

    await Course.insertMany(courses);
    console.log('Courses Seeded successfully!');

    // Close connection
    await mongoose.connection.close();
    console.log('Seeder disconnected.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data: ', error.message);
    process.exit(1);
  }
};

seedData();
