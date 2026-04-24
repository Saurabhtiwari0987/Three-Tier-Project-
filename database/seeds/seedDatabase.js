/**
 * Codekerdos — Database Seed Script
 * Run: node database/seeds/seedDatabase.js
 * (from project root, after setting MONGODB_URI in backend/.env)
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '../backend/.env' });

// ── Inline schemas (mirrors backend models) ──────────────────────

const userSchema = new mongoose.Schema({
  name: String, email: { type: String, unique: true }, password: String,
  role: { type: String, default: 'student' }, plan: { type: String, default: 'free' },
  enrolledCourses: [mongoose.Schema.Types.ObjectId], isEmailVerified: { type: Boolean, default: true },
}, { timestamps: true });

const lessonSchema = new mongoose.Schema({
  title: String, description: String, videoUrl: String,
  duration: Number, isFree: Boolean, order: Number,
});

const sectionSchema = new mongoose.Schema({
  title: String, order: Number, lessons: [lessonSchema],
});

const courseSchema = new mongoose.Schema({
  title: String, slug: { type: String, unique: true }, description: String,
  shortDescription: String, instructor: mongoose.Schema.Types.ObjectId,
  category: String, level: String, language: String,
  price: Number, originalPrice: Number, currency: { type: String, default: 'INR' },
  thumbnail: String, sections: [sectionSchema],
  requirements: [String], whatYouLearn: [String], tags: [String],
  rating: { type: Number, default: 0 }, totalReviews: { type: Number, default: 0 },
  totalStudents: { type: Number, default: 0 }, totalDuration: Number, totalLessons: Number,
  isFeatured: Boolean, isBestseller: Boolean, isNew: Boolean,
  isPublished: { type: Boolean, default: true }, certificate: { type: Boolean, default: true },
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', userSchema);
const Course = mongoose.models.Course || mongoose.model('Course', courseSchema);

// ── Seed Data ────────────────────────────────────────────────────

const seedUsers = async () => {
  const hashedPassword = await bcrypt.hash('Password@123', 12);

  const users = [
    { name: 'Admin User', email: 'admin@codekerdos.com', password: hashedPassword, role: 'admin', plan: 'enterprise', isEmailVerified: true },
    { name: 'Rajesh Kumar', email: 'rajesh@codekerdos.com', password: hashedPassword, role: 'instructor', plan: 'pro', isEmailVerified: true },
    { name: 'Priya Nair', email: 'priya@codekerdos.com', password: hashedPassword, role: 'instructor', plan: 'pro', isEmailVerified: true },
    { name: 'Amit Patel', email: 'amit@codekerdos.com', password: hashedPassword, role: 'instructor', plan: 'pro', isEmailVerified: true },
    { name: 'Vikram Mehta', email: 'vikram@codekerdos.com', password: hashedPassword, role: 'instructor', plan: 'pro', isEmailVerified: true },
    { name: 'Dr. Sneha Gupta', email: 'sneha@codekerdos.com', password: hashedPassword, role: 'instructor', plan: 'enterprise', isEmailVerified: true },
    { name: 'Test Student', email: 'student@codekerdos.com', password: hashedPassword, role: 'student', plan: 'free', isEmailVerified: true },
  ];

  await User.deleteMany({});
  const created = await User.insertMany(users);
  console.log(`✅ Seeded ${created.length} users`);
  return created;
};

const seedCourses = async (instructors) => {
  const [, rajesh, priya, amit, vikram, sneha] = instructors;

  const makeSections = (count) => Array.from({ length: count }, (_, si) => ({
    title: `Section ${si + 1}: Module ${si + 1}`,
    order: si,
    lessons: Array.from({ length: 5 }, (_, li) => ({
      title: `Lesson ${li + 1}`,
      description: `Detailed lesson content for section ${si + 1}, lesson ${li + 1}`,
      videoUrl: `https://codekerdos-content.s3.ap-south-1.amazonaws.com/courses/sample/lesson-${si + 1}-${li + 1}.mp4`,
      duration: 900 + Math.floor(Math.random() * 1800),
      isFree: si === 0 && li < 2,
      order: li,
    })),
  }));

  const courses = [
    {
      title: 'AWS Solutions Architect — Complete Guide 2024',
      slug: 'aws-solutions-architect-complete-guide',
      description: 'Master AWS from scratch and pass the AWS Solutions Architect Associate (SAA-C03) exam. This comprehensive course covers all major AWS services — EC2, S3, RDS, VPC, IAM, Lambda, ECS, EKS and 50+ more. Includes 3 full-length practice exams and 20+ hands-on labs.',
      shortDescription: 'Complete AWS SAA-C03 prep with 42 hours of content, labs and practice exams.',
      instructor: rajesh._id,
      category: 'cloud',
      level: 'Intermediate',
      language: 'Hindi + English',
      price: 999,
      originalPrice: 4999,
      sections: makeSections(8),
      requirements: ['Basic understanding of IT concepts', 'A computer with internet access', 'AWS Free Tier account (free to create)'],
      whatYouLearn: ['Pass the AWS SAA-C03 exam', 'Design highly available cloud architectures', 'Deploy applications on EC2, ECS, EKS', 'Configure VPC, subnets, security groups', 'Implement IAM policies and security best practices', 'Use S3, CloudFront, Route 53 for content delivery'],
      tags: ['AWS', 'Cloud', 'SAA-C03', 'DevOps'],
      rating: 4.9, totalReviews: 3420, totalStudents: 15000, totalDuration: 2520, totalLessons: 180,
      isFeatured: true, isBestseller: true, isNew: false, isPublished: true,
    },
    {
      title: 'Complete DevOps Bootcamp 2024',
      slug: 'complete-devops-bootcamp-2024',
      description: 'The most complete DevOps course — covering Docker, Kubernetes, Jenkins, Terraform, Ansible, GitLab CI/CD, Prometheus, Grafana, and more. Build real CI/CD pipelines and deploy production-grade containerized applications.',
      shortDescription: 'Docker, K8s, Jenkins, Terraform, Ansible — everything DevOps in one course.',
      instructor: amit._id,
      category: 'devops',
      level: 'Beginner',
      language: 'Hindi + English',
      price: 1299,
      originalPrice: 5999,
      sections: makeSections(10),
      requirements: ['Basic Linux command line knowledge', 'Understanding of software development lifecycle'],
      whatYouLearn: ['Master Docker and container orchestration with Kubernetes', 'Build CI/CD pipelines with Jenkins and GitLab', 'Infrastructure as Code with Terraform', 'Configuration management with Ansible', 'Monitor applications with Prometheus and Grafana'],
      tags: ['DevOps', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform'],
      rating: 4.8, totalReviews: 2800, totalStudents: 12000, totalDuration: 3300, totalLessons: 220,
      isFeatured: true, isBestseller: false, isNew: false, isPublished: true,
    },
    {
      title: 'DSA Master Course — Crack FAANG Interviews',
      slug: 'dsa-master-course-crack-faang',
      description: 'The most comprehensive DSA course for cracking FAANG and top tech company interviews. 500+ problems solved with detailed explanations. Covers arrays, strings, trees, graphs, dynamic programming, system design patterns and more.',
      shortDescription: '500+ problems, full DSA curriculum — crack Google, Amazon, Microsoft interviews.',
      instructor: priya._id,
      category: 'dsa',
      level: 'All Levels',
      language: 'Hindi + English',
      price: 899,
      originalPrice: 3999,
      sections: makeSections(12),
      requirements: ['Basic programming knowledge in any language', 'Willingness to practice daily'],
      whatYouLearn: ['Master all major data structures: arrays, trees, graphs, heaps, tries', 'Solve 500+ LeetCode problems categorized by pattern', 'Dynamic programming with 50+ classic problems', 'Graph algorithms: BFS, DFS, Dijkstra, Union-Find', 'Ace technical interviews at FAANG companies'],
      tags: ['DSA', 'Algorithms', 'FAANG', 'LeetCode', 'Interviews'],
      rating: 4.9, totalReviews: 5100, totalStudents: 25000, totalDuration: 4800, totalLessons: 320,
      isFeatured: true, isBestseller: true, isNew: false, isPublished: true,
    },
    {
      title: 'System Design for Senior Engineers',
      slug: 'system-design-senior-engineers',
      description: 'Learn to design large-scale distributed systems from scratch. Cover real-world architectures like Netflix, Uber, WhatsApp, Twitter, and YouTube. Includes HLD, LLD, database design, caching, message queues, and microservices patterns.',
      shortDescription: 'Design Netflix, Uber, WhatsApp at scale — ace your senior engineer interviews.',
      instructor: vikram._id,
      category: 'system-design',
      level: 'Advanced',
      language: 'Hindi + English',
      price: 1499,
      originalPrice: 6999,
      sections: makeSections(7),
      requirements: ['2+ years of software development experience', 'Understanding of databases and networking basics'],
      whatYouLearn: ['Design URL shorteners, rate limiters, CDNs', 'Architect for millions of concurrent users', 'Choose between SQL and NoSQL databases', 'Implement caching strategies with Redis', 'Design event-driven systems with Kafka', 'Microservices vs monolith trade-offs'],
      tags: ['System Design', 'Architecture', 'Distributed Systems', 'Microservices'],
      rating: 4.8, totalReviews: 1920, totalStudents: 8000, totalDuration: 2100, totalLessons: 140,
      isFeatured: true, isBestseller: false, isNew: false, isPublished: true,
    },
    {
      title: 'Agentic AI & LLM Engineering',
      slug: 'agentic-ai-llm-engineering',
      description: 'Build production-grade AI agents and LLM-powered applications. Learn LangChain, AutoGen, CrewAI, OpenAI API, vector databases (Pinecone, Weaviate), RAG pipelines, function calling, and deploying AI apps to production.',
      shortDescription: 'LangChain, AutoGen, RAG, vector DBs — build real AI agents for production.',
      instructor: sneha._id,
      category: 'ai',
      level: 'Intermediate',
      language: 'English',
      price: 1999,
      originalPrice: 8999,
      sections: makeSections(9),
      requirements: ['Python programming (intermediate level)', 'Basic understanding of machine learning concepts'],
      whatYouLearn: ['Build multi-agent AI systems with AutoGen and CrewAI', 'Create RAG pipelines with LangChain', 'Work with OpenAI, Anthropic, and open-source LLMs', 'Deploy AI agents to production with FastAPI', 'Implement vector databases for semantic search', 'Fine-tune models and evaluate LLM performance'],
      tags: ['AI', 'LLM', 'LangChain', 'Agents', 'OpenAI', 'RAG'],
      rating: 4.9, totalReviews: 820, totalStudents: 3500, totalDuration: 2400, totalLessons: 160,
      isFeatured: true, isBestseller: false, isNew: true, isPublished: true,
    },
    {
      title: 'Multi-Cloud Architecture Mastery',
      slug: 'multi-cloud-architecture-mastery',
      description: 'Master AWS, Azure, and Google Cloud Platform together. Learn multi-cloud strategy, avoid vendor lock-in, and build resilient enterprise cloud solutions that span multiple providers. Includes Terraform for multi-cloud IaC.',
      shortDescription: 'AWS + Azure + GCP in one course — design resilient multi-cloud enterprise solutions.',
      instructor: rajesh._id,
      category: 'multi-cloud',
      level: 'Advanced',
      language: 'Hindi + English',
      price: 1799,
      originalPrice: 7999,
      sections: makeSections(9),
      requirements: ['Experience with at least one cloud provider', 'Understanding of networking and security fundamentals'],
      whatYouLearn: ['Compare AWS, Azure and GCP services side-by-side', 'Design multi-cloud architectures for high availability', 'Multi-cloud Terraform configurations', 'Cross-cloud networking with VPNs and peering', 'Cost optimization across multiple clouds', 'Multi-cloud security and compliance'],
      tags: ['Multi-Cloud', 'AWS', 'Azure', 'GCP', 'Terraform'],
      rating: 4.7, totalReviews: 1100, totalStudents: 5500, totalDuration: 2880, totalLessons: 192,
      isFeatured: true, isBestseller: false, isNew: false, isPublished: true,
    },
  ];

  await Course.deleteMany({});
  const created = await Course.insertMany(courses);
  console.log(`✅ Seeded ${created.length} courses`);
  return created;
};

// ── Main ─────────────────────────────────────────────────────────

const seed = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/codekerdos';
    console.log(`🔗 Connecting to MongoDB: ${uri.split('@').pop() || uri}`);
    await mongoose.connect(uri);
    console.log('✅ MongoDB connected\n');

    const users = await seedUsers();
    await seedCourses(users);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📋 Test Credentials:');
    console.log('  Admin:      admin@codekerdos.com   / Password@123');
    console.log('  Instructor: rajesh@codekerdos.com  / Password@123');
    console.log('  Student:    student@codekerdos.com / Password@123');
  } catch (err) {
    console.error('❌ Seed error:', err);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
    process.exit(0);
  }
};

seed();
