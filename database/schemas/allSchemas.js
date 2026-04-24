/**
 * Codekerdos — MongoDB Schema Documentation
 * These are visual references for the collections. Actual schemas live in backend/models/
 */

// ──────────────────────────────────────────────────────────────────
// COLLECTION: users
// ──────────────────────────────────────────────────────────────────
const UserSchema = {
  _id: 'ObjectId (auto)',
  name: 'String — required, max 80 chars',
  email: 'String — required, unique, lowercase',
  password: 'String — bcrypt hashed, min 8 chars, select: false',
  avatar: 'String — URL to profile image',
  role: "String — enum: ['student', 'instructor', 'admin'], default: 'student'",
  plan: "String — enum: ['free', 'pro', 'enterprise'], default: 'free'",
  planExpiresAt: 'Date — null for free plan',
  enrolledCourses: '[ObjectId] — refs to Course',
  wishlist: '[ObjectId] — refs to Course',
  stripeCustomerId: 'String — Stripe customer ID',
  isEmailVerified: 'Boolean — default: false',
  lastLogin: 'Date',
  bio: 'String — max 500 chars',
  socialLinks: {
    linkedin: 'String',
    github: 'String',
    twitter: 'String',
  },
  createdAt: 'Date (auto)',
  updatedAt: 'Date (auto)',
};

// ──────────────────────────────────────────────────────────────────
// COLLECTION: courses
// ──────────────────────────────────────────────────────────────────
const CourseSchema = {
  _id: 'ObjectId (auto)',
  title: 'String — required, max 120 chars',
  slug: 'String — unique, auto-generated from title',
  description: 'String — full course description (HTML allowed)',
  shortDescription: 'String — max 200 chars, used in cards',
  instructor: 'ObjectId — ref: User (instructor role)',
  category: "String — enum: ['cloud','multi-cloud','devops','dsa','system-design','ai']",
  level: "String — enum: ['Beginner','Intermediate','Advanced','All Levels']",
  language: 'String — e.g. "Hindi + English"',
  price: 'Number — in INR (e.g. 999)',
  originalPrice: 'Number — crossed-out price for discount display',
  currency: "String — default: 'INR'",
  thumbnail: 'String — S3 image URL',
  previewVideo: 'String — S3 video URL (free preview)',
  sections: [{
    title: 'String',
    order: 'Number',
    lessons: [{
      title: 'String',
      description: 'String',
      videoUrl: 'String — S3 private video URL',
      duration: 'Number — seconds',
      isFree: 'Boolean — preview lesson',
      order: 'Number',
      resources: [{
        title: 'String',
        url: 'String',
        type: "String — enum: ['pdf','zip','link','code']",
      }],
    }],
  }],
  requirements: '[String]',
  whatYouLearn: '[String]',
  tags: '[String]',
  rating: 'Number — 0–5, auto-calculated from reviews',
  totalReviews: 'Number — auto-updated',
  totalStudents: 'Number — incremented on enrollment',
  totalDuration: 'Number — total minutes',
  totalLessons: 'Number',
  isFeatured: 'Boolean',
  isBestseller: 'Boolean',
  isNew: 'Boolean',
  isPublished: 'Boolean — only published courses visible to students',
  publishedAt: 'Date',
  lastUpdated: 'Date',
  certificate: 'Boolean — default: true',
  createdAt: 'Date (auto)',
  updatedAt: 'Date (auto)',
};

// ──────────────────────────────────────────────────────────────────
// COLLECTION: enrollments
// ──────────────────────────────────────────────────────────────────
const EnrollmentSchema = {
  _id: 'ObjectId (auto)',
  user: 'ObjectId — ref: User',
  course: 'ObjectId — ref: Course',
  paymentId: 'String — Stripe payment intent ID',
  amountPaid: 'Number — 0 for free courses',
  currency: "String — default: 'INR'",
  status: "String — enum: ['active','completed','refunded']",
  progress: [{
    lessonId: 'ObjectId',
    completed: 'Boolean',
    watchedSeconds: 'Number',
    completedAt: 'Date',
  }],
  completionPercentage: 'Number — 0–100',
  certificateIssued: 'Boolean',
  certificateUrl: 'String — S3 PDF URL',
  enrolledAt: 'Date',
  completedAt: 'Date',
  lastAccessedAt: 'Date',
  // Index: { user: 1, course: 1 } — unique (one enrollment per user per course)
};

// ──────────────────────────────────────────────────────────────────
// COLLECTION: reviews
// ──────────────────────────────────────────────────────────────────
const ReviewSchema = {
  _id: 'ObjectId (auto)',
  user: 'ObjectId — ref: User',
  course: 'ObjectId — ref: Course',
  rating: 'Number — 1–5, required',
  title: 'String — max 120 chars',
  comment: 'String — required, max 1000 chars',
  helpful: 'Number — upvote count',
  isVerifiedPurchase: 'Boolean — true if amountPaid > 0',
  createdAt: 'Date (auto)',
  // Index: { user: 1, course: 1 } — unique (one review per enrollment)
  // Post-save hook: auto-updates course rating and totalReviews
};

// ──────────────────────────────────────────────────────────────────
// COLLECTION: payments
// ──────────────────────────────────────────────────────────────────
const PaymentSchema = {
  _id: 'ObjectId (auto)',
  user: 'ObjectId — ref: User',
  course: 'ObjectId — ref: Course (null for subscriptions)',
  plan: "String — enum: ['free','pro','enterprise'] (null for course purchases)",
  stripeSessionId: 'String',
  stripePaymentIntentId: 'String',
  amount: 'Number — in INR',
  currency: "String — default: 'inr'",
  status: "String — enum: ['pending','completed','failed','refunded']",
  type: "String — enum: ['course_purchase','subscription']",
  billingCycle: "String — enum: ['monthly','yearly'] (null for one-time)",
  receipt: 'String — receipt URL',
  refundedAt: 'Date',
  refundReason: 'String',
  metadata: 'Mixed — extra Stripe metadata',
  createdAt: 'Date (auto)',
};

module.exports = { UserSchema, CourseSchema, EnrollmentSchema, ReviewSchema, PaymentSchema };
