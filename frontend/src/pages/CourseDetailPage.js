import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import './CourseDetailPage.css';

const mockCourse = {
  _id: '1',
  title: 'AWS Solutions Architect - Complete Guide',
  description: 'Master AWS services and become a certified Solutions Architect. This comprehensive course covers all the AWS services you need to pass the SAA-C03 exam and build real-world cloud solutions.',
  longDescription: 'This course is your complete guide to mastering Amazon Web Services. Whether you are a complete beginner or an experienced developer wanting to move to the cloud, this course will take you from zero to AWS certified. We cover over 100 AWS services with hands-on labs, real-world projects, and exam-focused practice questions.',
  instructor: { name: 'Rajesh Kumar', bio: 'AWS Certified Solutions Architect Professional with 10+ years of cloud experience. Former Amazon engineer.', avatar: 'RK', totalCourses: 5, totalStudents: 45000 },
  price: 999, originalPrice: 4999, rating: 4.9, totalReviews: 3420, totalStudents: 15000,
  category: 'cloud', level: 'Intermediate', duration: '42h', totalLectures: 380,
  isBestseller: true, lastUpdated: 'November 2024', language: 'Hindi + English',
  whatYouLearn: [
    'Master 50+ AWS services hands-on', 'Pass the AWS SAA-C03 certification exam',
    'Design highly available and scalable architectures', 'Deploy applications using EC2, ECS, and Lambda',
    'Set up VPCs, subnets, and security groups', 'Use RDS, DynamoDB, and ElastiCache',
    'Implement CI/CD with CodePipeline and CodeDeploy', 'Monitor apps with CloudWatch and X-Ray',
  ],
  requirements: ['Basic understanding of networking', 'Familiarity with any programming language', 'A computer with internet access'],
  curriculum: [
    { section: 'Getting Started with AWS', lectures: 8, duration: '2h 15m' },
    { section: 'EC2 & Compute Services', lectures: 24, duration: '6h 40m' },
    { section: 'VPC & Networking', lectures: 18, duration: '5h 10m' },
    { section: 'Storage: S3, EBS & EFS', lectures: 20, duration: '5h 30m' },
    { section: 'Databases: RDS, DynamoDB', lectures: 22, duration: '6h 20m' },
    { section: 'Security & IAM', lectures: 16, duration: '4h 45m' },
    { section: 'High Availability & Scaling', lectures: 14, duration: '4h 00m' },
    { section: 'Serverless & Lambda', lectures: 18, duration: '5h 10m' },
    { section: 'Practice Exams & Tips', lectures: 10, duration: '2h 30m' },
  ],
};

const CourseDetailPage = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(mockCourse);
  const [enrolling, setEnrolling] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const { user } = useAuth();

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_API_URL}/courses/${id}`)
      .then(res => setCourse(res.data.course))
      .catch(() => setCourse(mockCourse));
  }, [id]);

  const handleEnroll = async () => {
    if (!user) { toast.error('Please login to enroll'); return; }
    setEnrolling(true);
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/enrollments`, { courseId: id });
      toast.success('Enrolled successfully! Happy learning 🎉');
    } catch (err) {
      toast.error('Enrollment failed. Please try again.');
    } finally {
      setEnrolling(false);
    }
  };

  const discount = course.originalPrice
    ? Math.round((1 - course.price / course.originalPrice) * 100)
    : 0;

  return (
    <div className="course-detail-page">
      {/* Hero */}
      <div className="detail-hero">
        <div className="container detail-hero-inner">
          <div className="detail-hero-left">
            {course.isBestseller && <span className="badge-tag bestseller" style={{ position: 'static', display: 'inline-block', marginBottom: '12px' }}>Bestseller</span>}
            <h1>{course.title}</h1>
            <p className="detail-desc">{course.description}</p>
            <div className="detail-meta">
              <span className="rating-big">⭐ {course.rating}</span>
              <span className="text-secondary">({course.totalReviews?.toLocaleString()} ratings)</span>
              <span className="text-secondary">•</span>
              <span className="text-secondary">{course.totalStudents?.toLocaleString()} students</span>
            </div>
            <p className="detail-instructor">Created by <strong>{course.instructor?.name}</strong></p>
            <div className="detail-info-row">
              <span>📅 Updated {course.lastUpdated}</span>
              <span>🌐 {course.language}</span>
              <span>📊 {course.level}</span>
              <span>⏱️ {course.duration}</span>
              <span>📝 {course.totalLectures} lectures</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="container detail-layout">
        <div className="detail-main">
          {/* Tabs */}
          <div className="detail-tabs">
            {['overview', 'curriculum', 'instructor', 'reviews'].map(tab => (
              <button
                key={tab}
                className={`detail-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="tab-content">
              <div className="learn-section">
                <h2>What You'll Learn</h2>
                <div className="learn-grid">
                  {course.whatYouLearn?.map((item, i) => (
                    <div key={i} className="learn-item">
                      <span className="check-icon">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="requirements-section">
                <h2>Requirements</h2>
                <ul>
                  {course.requirements?.map((req, i) => <li key={i}>{req}</li>)}
                </ul>
              </div>
              <div className="desc-section">
                <h2>Course Description</h2>
                <p>{course.longDescription}</p>
              </div>
            </div>
          )}

          {activeTab === 'curriculum' && (
            <div className="tab-content">
              <h2>Course Curriculum</h2>
              <p className="curriculum-meta">{course.curriculum?.length} sections • {course.totalLectures} lectures • {course.duration} total</p>
              <div className="curriculum-list">
                {course.curriculum?.map((section, i) => (
                  <div key={i} className="curriculum-section">
                    <div className="section-header-row">
                      <span className="section-title-text">{section.section}</span>
                      <span className="section-meta">{section.lectures} lectures • {section.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'instructor' && (
            <div className="tab-content">
              <h2>Your Instructor</h2>
              <div className="instructor-card">
                <div className="instructor-avatar">{course.instructor?.avatar}</div>
                <div>
                  <h3>{course.instructor?.name}</h3>
                  <p className="instructor-bio">{course.instructor?.bio}</p>
                  <div className="instructor-stats">
                    <span>📚 {course.instructor?.totalCourses} Courses</span>
                    <span>👥 {course.instructor?.totalStudents?.toLocaleString()} Students</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="tab-content">
              <h2>Student Reviews</h2>
              <div className="rating-overview">
                <span className="big-rating">{course.rating}</span>
                <div>
                  <div className="stars-big">{'⭐'.repeat(5)}</div>
                  <p>Course Rating • {course.totalReviews?.toLocaleString()} ratings</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Sidebar */}
        <aside className="detail-sidebar">
          <div className="enroll-card">
            <div className="enroll-price">
              <span className="big-price">₹{course.price?.toLocaleString()}</span>
              {course.originalPrice && (
                <>
                  <span className="orig-price">₹{course.originalPrice?.toLocaleString()}</span>
                  <span className="discount-badge">{discount}% off</span>
                </>
              )}
            </div>
            <div className="timer-banner">⏰ 2 days left at this price!</div>
            <button
              className="btn-primary enroll-btn"
              onClick={handleEnroll}
              disabled={enrolling}
            >
              {enrolling ? 'Processing...' : 'Enroll Now'}
            </button>
            <Link to="/pricing" className="btn-outline enroll-btn" style={{ textAlign: 'center', display: 'block' }}>
              Try Pro — All Courses ₹999/mo
            </Link>
            <p className="money-back">30-Day Money-Back Guarantee</p>
            <div className="course-includes">
              <h4>This course includes:</h4>
              <ul>
                <li>⏱️ {course.duration} on-demand video</li>
                <li>📁 Downloadable resources</li>
                <li>📱 Access on mobile & desktop</li>
                <li>♾️ Full lifetime access</li>
                <li>🏆 Certificate of completion</li>
                <li>💬 Community access</li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CourseDetailPage;
