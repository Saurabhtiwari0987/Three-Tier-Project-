/**
 * Codekerdos — MongoDB Index Migrations
 * Run this once against your MongoDB instance to create all indexes.
 *
 * Usage: node database/migrations/createIndexes.js
 */

const mongoose = require('mongoose');
require('dotenv').config({ path: '../backend/.env' });

const createIndexes = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/codekerdos';
  await mongoose.connect(uri);
  console.log('✅ Connected to MongoDB\n');

  const db = mongoose.connection.db;

  // ── users ──────────────────────────────────────────────────────
  const users = db.collection('users');
  await users.createIndex({ email: 1 }, { unique: true, name: 'email_unique' });
  await users.createIndex({ role: 1 }, { name: 'role_idx' });
  await users.createIndex({ plan: 1 }, { name: 'plan_idx' });
  await users.createIndex({ createdAt: -1 }, { name: 'users_created_desc' });
  console.log('✅ users indexes created');

  // ── courses ────────────────────────────────────────────────────
  const courses = db.collection('courses');
  await courses.createIndex({ slug: 1 }, { unique: true, name: 'slug_unique' });
  await courses.createIndex({ category: 1 }, { name: 'category_idx' });
  await courses.createIndex({ isPublished: 1, isFeatured: 1 }, { name: 'published_featured_idx' });
  await courses.createIndex({ isPublished: 1, category: 1, level: 1 }, { name: 'browse_idx' });
  await courses.createIndex({ isPublished: 1, totalStudents: -1 }, { name: 'popular_idx' });
  await courses.createIndex({ isPublished: 1, rating: -1 }, { name: 'rating_idx' });
  await courses.createIndex({ isPublished: 1, price: 1 }, { name: 'price_asc_idx' });
  await courses.createIndex({ isPublished: 1, createdAt: -1 }, { name: 'newest_idx' });
  await courses.createIndex(
    { title: 'text', description: 'text', tags: 'text' },
    { name: 'text_search_idx', weights: { title: 10, tags: 5, description: 1 } }
  );
  console.log('✅ courses indexes created');

  // ── enrollments ────────────────────────────────────────────────
  const enrollments = db.collection('enrollments');
  await enrollments.createIndex({ user: 1, course: 1 }, { unique: true, name: 'user_course_unique' });
  await enrollments.createIndex({ user: 1, status: 1 }, { name: 'user_status_idx' });
  await enrollments.createIndex({ user: 1, lastAccessedAt: -1 }, { name: 'user_recent_idx' });
  await enrollments.createIndex({ course: 1 }, { name: 'course_idx' });
  console.log('✅ enrollments indexes created');

  // ── reviews ────────────────────────────────────────────────────
  const reviews = db.collection('reviews');
  await reviews.createIndex({ user: 1, course: 1 }, { unique: true, name: 'review_unique' });
  await reviews.createIndex({ course: 1, createdAt: -1 }, { name: 'course_reviews_idx' });
  await reviews.createIndex({ course: 1, rating: -1 }, { name: 'course_rating_idx' });
  console.log('✅ reviews indexes created');

  // ── payments ───────────────────────────────────────────────────
  const payments = db.collection('payments');
  await payments.createIndex({ user: 1, createdAt: -1 }, { name: 'user_payments_idx' });
  await payments.createIndex({ stripeSessionId: 1 }, { name: 'stripe_session_idx', sparse: true });
  await payments.createIndex({ status: 1 }, { name: 'payment_status_idx' });
  console.log('✅ payments indexes created');

  console.log('\n🎉 All indexes created successfully!');
  await mongoose.disconnect();
  process.exit(0);
};

createIndexes().catch(err => {
  console.error('❌ Migration failed:', err);
  process.exit(1);
});
