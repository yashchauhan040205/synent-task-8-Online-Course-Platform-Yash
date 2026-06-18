const Razorpay = require('razorpay');
const crypto = require('crypto');
const Course = require('../models/Course');
const User = require('../models/User');
const Enrollment = require('../models/Enrollment');
const Progress = require('../models/Progress');
const sendEmail = require('../utils/sendEmail');

let razorpayInstance = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  try {
    razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
    console.log('Razorpay initialized successfully in Test/Live mode.');
  } catch (err) {
    console.error('Error initializing Razorpay: ', err.message);
  }
} else {
  console.log('Razorpay keys not configured. Running payments in Mock Mode (automatic approval).');
}

// @desc    Create Razorpay Order
// @route   POST /api/payments/order
// @access  Private
exports.createOrder = async (req, res) => {
  try {
    const { courseId } = req.body;
    const userId = req.user.id;

    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    // Check if user is already enrolled
    const user = await User.findById(userId);
    if (user.enrolledCourses.includes(courseId)) {
      return res.status(400).json({ success: false, message: 'You are already enrolled in this course' });
    }

    // If Razorpay is not configured, send a Mock Order
    if (!razorpayInstance) {
      const mockOrder = {
        id: `mock_order_${crypto.randomBytes(8).toString('hex')}`,
        amount: course.price * 100, // in paise
        currency: 'INR',
        isMock: true,
        courseId: course._id
      };
      return res.status(200).json({ success: true, order: mockOrder, isMock: true });
    }

    // Razorpay Integration order creation
    const options = {
      amount: Math.round(course.price * 100), // amount in smallest currency unit (paise)
      currency: 'INR',
      receipt: `receipt_${courseId.toString().substring(0, 5)}_${userId.toString().substring(0, 5)}_${Date.now()}`
    };

    const order = await razorpayInstance.orders.create(options);
    res.status(200).json({
      success: true,
      order,
      isMock: false,
      key: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Verify Razorpay Payment Signature & Enroll User
// @route   POST /api/payments/verify
// @access  Private
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_payment_id,
      razorpay_order_id,
      razorpay_signature,
      courseId,
      isMock
    } = req.body;

    const userId = req.user.id;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    let isPaymentValid = false;

    // Handle Mock verification
    if (isMock || !razorpayInstance) {
      isPaymentValid = true;
    } else {
      // Real Razorpay signature verification
      const signString = razorpay_order_id + '|' + razorpay_payment_id;
      const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(signString.toString())
        .digest('hex');

      if (expectedSignature === razorpay_signature) {
        isPaymentValid = true;
      }
    }

    if (!isPaymentValid) {
      return res.status(400).json({ success: false, message: 'Payment verification failed' });
    }

    // Check if already enrolled to avoid duplicates
    const user = await User.findById(userId);
    if (!user.enrolledCourses.includes(courseId)) {
      user.enrolledCourses.push(courseId);
      await user.save();
    }

    // Save/Update enrollment details
    const enrollment = await Enrollment.create({
      userId,
      courseId,
      paymentId: razorpay_payment_id || `mock_pay_${crypto.randomBytes(6).toString('hex')}`,
      amount: course.price,
      status: 'completed'
    });

    // Initialize progress entry for this course and student
    await Progress.findOneAndUpdate(
      { userId, courseId },
      { userId, courseId, completedLessons: [], percentage: 0 },
      { upsert: true, new: true }
    );

    // Send Enrollment Confirmation Email
    const htmlContent = `
      <h1>Enrollment Confirmed!</h1>
      <p>Dear ${user.name},</p>
      <p>Congratulations! You have successfully enrolled in the course: <strong>${course.title}</strong>.</p>
      <p>Instructor: ${course.instructorName}</p>
      <p>Price Paid: ₹${course.price}</p>
      <p>Log in to your dashboard to start learning immediately!</p>
      <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/dashboard" style="background-color: #4F46E5; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block; margin-top: 10px;">Go to Dashboard</a>
    `;

    try {
      await sendEmail({
        email: user.email,
        subject: `Enrollment Confirmed: ${course.title}`,
        html: htmlContent
      });
    } catch (err) {
      console.error('Enrollment email could not be sent: ', err.message);
    }

    res.status(200).json({
      success: true,
      message: 'Payment verified and enrollment successful',
      enrollment
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
