const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Payment = require('../models/Payment');
const Course = require('../models/Course');
const User = require('../models/User');
const Enrollment = require('../models/Enrollment');

const PLAN_PRICES = {
  pro: { monthly: 99900, yearly: 799900 },       // in paise (INR × 100)
  enterprise: { monthly: 299900, yearly: 2499900 },
};

// @desc  Create Stripe checkout session for course purchase
// @route POST /api/payments/checkout/course
exports.createCourseCheckout = async (req, res, next) => {
  try {
    const { courseId } = req.body;
    const course = await Course.findById(courseId);
    if (!course)
      return res.status(404).json({ success: false, message: 'Course not found' });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: req.user.email,
      line_items: [{
        price_data: {
          currency: 'inr',
          unit_amount: course.price * 100,
          product_data: {
            name: course.title,
            description: course.shortDescription,
            images: course.thumbnail ? [course.thumbnail] : [],
          },
        },
        quantity: 1,
      }],
      metadata: { courseId: courseId.toString(), userId: req.user.id.toString(), type: 'course_purchase' },
      success_url: `${process.env.FRONTEND_URL}/dashboard?payment=success&course=${courseId}`,
      cancel_url: `${process.env.FRONTEND_URL}/courses/${courseId}?payment=cancelled`,
    });

    // Create pending payment record
    await Payment.create({
      user: req.user.id,
      course: courseId,
      stripeSessionId: session.id,
      amount: course.price,
      type: 'course_purchase',
      status: 'pending',
    });

    res.json({ success: true, sessionUrl: session.url, sessionId: session.id });
  } catch (err) {
    next(err);
  }
};

// @desc  Create Stripe checkout session for subscription plan
// @route POST /api/payments/checkout/subscription
exports.createSubscriptionCheckout = async (req, res, next) => {
  try {
    const { plan, billingCycle = 'monthly' } = req.body;

    if (!PLAN_PRICES[plan])
      return res.status(400).json({ success: false, message: 'Invalid plan' });

    const amount = PLAN_PRICES[plan][billingCycle];

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: req.user.email,
      line_items: [{
        price_data: {
          currency: 'inr',
          unit_amount: amount,
          product_data: {
            name: `Codekerdos ${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan`,
            description: `${billingCycle} billing — access to all courses`,
          },
        },
        quantity: 1,
      }],
      metadata: { plan, billingCycle, userId: req.user.id.toString(), type: 'subscription' },
      success_url: `${process.env.FRONTEND_URL}/dashboard?payment=success&plan=${plan}`,
      cancel_url: `${process.env.FRONTEND_URL}/pricing?payment=cancelled`,
    });

    await Payment.create({
      user: req.user.id,
      plan,
      stripeSessionId: session.id,
      amount: amount / 100,
      type: 'subscription',
      billingCycle,
      status: 'pending',
    });

    res.json({ success: true, sessionUrl: session.url, sessionId: session.id });
  } catch (err) {
    next(err);
  }
};

// @desc  Stripe webhook handler
// @route POST /api/payments/webhook
exports.stripeWebhook = async (req, res) => {
  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      req.headers['stripe-signature'],
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (err) {
    return res.status(400).json({ message: `Webhook Error: ${err.message}` });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const { courseId, userId, plan, billingCycle, type } = session.metadata;

    // Update payment record
    await Payment.findOneAndUpdate(
      { stripeSessionId: session.id },
      { status: 'completed', stripePaymentIntentId: session.payment_intent },
    );

    if (type === 'course_purchase') {
      // Auto-enroll user
      const existing = await Enrollment.findOne({ user: userId, course: courseId });
      if (!existing) {
        const course = await Course.findById(courseId);
        const progress = course.sections.flatMap(s =>
          s.lessons.map(l => ({ lessonId: l._id, completed: false, watchedSeconds: 0 }))
        );
        await Enrollment.create({ user: userId, course: courseId, paymentId: session.payment_intent, amountPaid: session.amount_total / 100, progress });
        await User.findByIdAndUpdate(userId, { $addToSet: { enrolledCourses: courseId } });
        await Course.findByIdAndUpdate(courseId, { $inc: { totalStudents: 1 } });
      }
    } else if (type === 'subscription') {
      const expiresAt = new Date();
      billingCycle === 'yearly'
        ? expiresAt.setFullYear(expiresAt.getFullYear() + 1)
        : expiresAt.setMonth(expiresAt.getMonth() + 1);
      await User.findByIdAndUpdate(userId, { plan, planExpiresAt: expiresAt });
    }
  }

  res.json({ received: true });
};

// @desc  Get my payment history
// @route GET /api/payments/history
exports.getPaymentHistory = async (req, res, next) => {
  try {
    const payments = await Payment.find({ user: req.user.id })
      .populate('course', 'title thumbnail')
      .sort('-createdAt');
    res.json({ success: true, payments });
  } catch (err) {
    next(err);
  }
};
