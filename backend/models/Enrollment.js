const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  lessonId: { type: mongoose.Schema.Types.ObjectId },
  completed: { type: Boolean, default: false },
  watchedSeconds: { type: Number, default: 0 },
  completedAt: { type: Date },
}, { _id: false });

const enrollmentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  paymentId: { type: String },
  amountPaid: { type: Number, default: 0 },
  currency: { type: String, default: 'INR' },
  status: {
    type: String,
    enum: ['active', 'completed', 'refunded'],
    default: 'active',
  },
  progress: [progressSchema],
  completionPercentage: { type: Number, default: 0 },
  certificateIssued: { type: Boolean, default: false },
  certificateUrl: { type: String },
  enrolledAt: { type: Date, default: Date.now },
  completedAt: { type: Date },
  lastAccessedAt: { type: Date, default: Date.now },
}, {
  timestamps: true,
});

// Ensure one enrollment per user per course
enrollmentSchema.index({ user: 1, course: 1 }, { unique: true });

// Update completionPercentage when progress changes
enrollmentSchema.methods.updateProgress = async function (lessonId, watched) {
  const lesson = this.progress.find(p => p.lessonId.equals(lessonId));
  if (lesson) {
    lesson.watchedSeconds = watched;
    if (!lesson.completed && watched >= 30) {
      lesson.completed = true;
      lesson.completedAt = new Date();
    }
  } else {
    this.progress.push({ lessonId, watchedSeconds: watched, completed: watched >= 30 });
  }
  const completed = this.progress.filter(p => p.completed).length;
  this.completionPercentage = Math.round((completed / this.progress.length) * 100);
  if (this.completionPercentage === 100) {
    this.status = 'completed';
    this.completedAt = new Date();
  }
  this.lastAccessedAt = new Date();
  return this.save();
};

module.exports = mongoose.model('Enrollment', enrollmentSchema);
