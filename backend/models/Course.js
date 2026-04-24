const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  videoUrl: { type: String },
  duration: { type: Number, default: 0 }, // seconds
  isFree: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
  resources: [{
    title: String,
    url: String,
    type: { type: String, enum: ['pdf', 'zip', 'link', 'code'] },
  }],
});

const sectionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  order: { type: Number, default: 0 },
  lessons: [lessonSchema],
});

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true,
    maxlength: [120, 'Title too long'],
  },
  slug: { type: String, unique: true },
  description: { type: String, required: true },
  shortDescription: { type: String, maxlength: 200 },
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['cloud', 'multi-cloud', 'devops', 'dsa', 'system-design', 'ai'],
  },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'All Levels'],
    default: 'All Levels',
  },
  language: { type: String, default: 'Hindi/English' },
  price: { type: Number, required: true, min: 0 },
  originalPrice: { type: Number },
  currency: { type: String, default: 'INR' },
  thumbnail: { type: String, default: '' },
  previewVideo: { type: String, default: '' },
  sections: [sectionSchema],
  requirements: [{ type: String }],
  whatYouLearn: [{ type: String }],
  tags: [{ type: String }],
  rating: { type: Number, default: 0, min: 0, max: 5 },
  totalReviews: { type: Number, default: 0 },
  totalStudents: { type: Number, default: 0 },
  totalDuration: { type: Number, default: 0 }, // minutes
  totalLessons: { type: Number, default: 0 },
  isFeatured: { type: Boolean, default: false },
  isBestseller: { type: Boolean, default: false },
  isNew: { type: Boolean, default: false },
  isPublished: { type: Boolean, default: false },
  publishedAt: { type: Date },
  lastUpdated: { type: Date, default: Date.now },
  certificate: { type: Boolean, default: true },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
});

// Virtual: formatted duration
courseSchema.virtual('duration').get(function () {
  const h = Math.floor(this.totalDuration / 60);
  const m = this.totalDuration % 60;
  return h > 0 ? `${h}h ${m > 0 ? m + 'm' : ''}`.trim() : `${m}m`;
});

// Auto-generate slug
courseSchema.pre('save', function (next) {
  if (this.isModified('title') && !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }
  next();
});

module.exports = mongoose.model('Course', courseSchema);
