import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import CourseCard from '../components/CourseCard';
import './HomePage.css';

const stats = [
  { label: 'Active Students', value: '50,000+' },
  { label: 'Expert Instructors', value: '30+' },
  { label: 'Courses Available', value: '100+' },
  { label: 'Completion Rate', value: '94%' },
];

const categories = [
  { id: 'cloud', label: 'AWS Cloud', icon: '☁️', color: '#3b82f6', desc: 'Master AWS services, certifications & cloud architecture' },
  { id: 'multi-cloud', label: 'Multi Cloud', icon: '🌐', color: '#06b6d4', desc: 'Azure, GCP & multi-cloud strategies' },
  { id: 'devops', label: 'DevOps', icon: '⚙️', color: '#f59e0b', desc: 'CI/CD, Kubernetes, Docker & automation' },
  { id: 'dsa', label: 'DSA', icon: '🧮', color: '#10b981', desc: 'Data structures, algorithms & competitive coding' },
  { id: 'system-design', label: 'System Design', icon: '🏗️', color: '#8b5cf6', desc: 'Scalable systems, microservices & architecture' },
  { id: 'ai', label: 'Agentic AI', icon: '🤖', color: '#ec4899', desc: 'LLMs, AI agents, RAG & production AI systems' },
];

const testimonials = [
  { name: 'Rahul Sharma', role: 'DevOps Engineer @ Amazon', text: 'Codekerdos completely transformed my career. Got a 3x salary hike after completing the DevOps course!', avatar: 'RS' },
  { name: 'Priya Singh', role: 'Cloud Architect @ Microsoft', text: 'The AWS course is incredibly thorough. Passed my SAA-C03 in first attempt. Highly recommended!', avatar: 'PS' },
  { name: 'Arjun Mehta', role: 'SDE @ Google', text: 'Best DSA course I have ever taken. The problems and explanations are top-notch. Worth every rupee!', avatar: 'AM' },
];

const HomePage = () => {
  const [featuredCourses, setFeaturedCourses] = useState([]);

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/courses?featured=true&limit=6`);
        setFeaturedCourses(res.data.courses || []);
      } catch (err) {
        // Use mock data if API not available
        setFeaturedCourses(mockCourses);
      }
    };
    loadCourses();
  }, []);

  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb orb-1"></div>
          <div className="hero-orb orb-2"></div>
          <div className="hero-orb orb-3"></div>
          <div className="hero-grid"></div>
        </div>
        <div className="container hero-content">
          <div className="hero-badge badge">
            <span>🚀</span> India's #1 Platform for Tech Excellence
          </div>
          <h1 className="hero-title">
            Master the Skills That<br />
            <span className="gradient-text">Tech Giants</span> Demand
          </h1>
          <p className="hero-subtitle">
            Learn AWS, DevOps, DSA, System Design & Agentic AI from industry experts.
            Land your dream job with job-ready skills and real-world projects.
          </p>
          <div className="hero-actions">
            <Link to="/courses" className="btn-primary" style={{ fontSize: '16px', padding: '16px 36px' }}>
              Explore Courses →
            </Link>
            <Link to="/pricing" className="btn-outline" style={{ fontSize: '16px', padding: '15px 34px' }}>
              View Pricing
            </Link>
          </div>
          <div className="hero-stats">
            {stats.map(s => (
              <div key={s.label} className="hero-stat">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <div className="badge">📚 What We Teach</div>
            <h2 className="section-title">All Course Categories</h2>
            <p className="section-subtitle">Six powerful domains to accelerate your tech career</p>
          </div>
          <div className="categories-grid">
            {categories.map(cat => (
              <Link key={cat.id} to={`/courses?category=${cat.id}`} className="category-card">
                <div className="cat-icon" style={{ color: cat.color, background: `${cat.color}15` }}>{cat.icon}</div>
                <h3 style={{ color: cat.color }}>{cat.label}</h3>
                <p>{cat.desc}</p>
                <span className="cat-arrow" style={{ color: cat.color }}>Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="courses-section">
        <div className="container">
          <div className="section-header">
            <div className="badge">🔥 Top Picks</div>
            <h2 className="section-title">Featured Courses</h2>
            <p className="section-subtitle">Handpicked courses loved by thousands of learners</p>
          </div>
          <div className="courses-grid">
            {(featuredCourses.length ? featuredCourses : mockCourses).map(course => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/courses" className="btn-primary">View All Courses</Link>
          </div>
        </div>
      </section>

      {/* WHY CODEKERDOS */}
      <section className="why-section">
        <div className="container">
          <div className="why-inner">
            <div className="why-left">
              <div className="badge">💡 Why Codekerdos?</div>
              <h2>Built for Developers,<br />by Developers</h2>
              <p>We are not just another learning platform. Every course is crafted by real engineers who have worked at top companies like Google, Amazon, Microsoft, and Flipkart.</p>
              <ul className="why-list">
                {[
                  '✅ Industry-relevant curriculum updated quarterly',
                  '✅ Hands-on projects & real-world case studies',
                  '✅ Community of 50,000+ learners & mentors',
                  '✅ Certificate of completion recognized by top firms',
                  '✅ Lifetime access to course content',
                  '✅ 30-day money-back guarantee',
                ].map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link to="/courses" className="btn-primary" style={{ display: 'inline-flex', marginTop: '24px' }}>
                Start Learning Free
              </Link>
            </div>
            <div className="why-right">
              <div className="why-visual">
                <div className="visual-card vc1">
                  <span>☁️</span>
                  <div>
                    <strong>AWS Certified</strong>
                    <small>2,500+ students certified this month</small>
                  </div>
                </div>
                <div className="visual-card vc2">
                  <span>🏆</span>
                  <div>
                    <strong>Top Rated Platform</strong>
                    <small>4.9/5 from 12,000+ reviews</small>
                  </div>
                </div>
                <div className="visual-card vc3">
                  <span>💼</span>
                  <div>
                    <strong>Placement Support</strong>
                    <small>Resume & interview prep included</small>
                  </div>
                </div>
                <div className="visual-card vc4">
                  <span>🤖</span>
                  <div>
                    <strong>AI-Powered Learning</strong>
                    <small>Personalized learning paths</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <div className="badge">💬 Success Stories</div>
            <h2 className="section-title">What Our Students Say</h2>
            <p className="section-subtitle">Real stories from real learners who transformed their careers</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="stars">{'⭐'.repeat(5)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.avatar}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <small>{t.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-glow"></div>
            <h2>Ready to Level Up Your Career?</h2>
            <p>Join 50,000+ developers who are already learning on Codekerdos</p>
            <div className="cta-actions">
              <Link to="/register" className="btn-primary" style={{ fontSize: '16px', padding: '16px 40px' }}>
                Start Free Today →
              </Link>
              <Link to="/pricing" className="btn-outline" style={{ fontSize: '16px', padding: '15px 38px' }}>
                See Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Mock data for demo
const mockCourses = [
  { _id: '1', title: 'AWS Solutions Architect - Complete Guide', description: 'Master AWS services and pass the SAA-C03 certification exam with hands-on labs', instructor: { name: 'Rajesh Kumar' }, price: 999, originalPrice: 4999, rating: 4.9, totalReviews: 3420, totalStudents: 15000, category: 'cloud', level: 'Intermediate', duration: '42h', isBestseller: true },
  { _id: '2', title: 'Complete DevOps Bootcamp 2024', description: 'Docker, Kubernetes, Jenkins, Terraform, Ansible and CI/CD pipelines from scratch', instructor: { name: 'Amit Patel' }, price: 1299, originalPrice: 5999, rating: 4.8, totalReviews: 2800, totalStudents: 12000, category: 'devops', level: 'Beginner', duration: '55h', isNew: false },
  { _id: '3', title: 'DSA Master Course - Crack FAANG', description: 'Data structures, algorithms and 500+ LeetCode problems with solutions', instructor: { name: 'Priya Nair' }, price: 899, originalPrice: 3999, rating: 4.9, totalReviews: 5100, totalStudents: 25000, category: 'dsa', level: 'All Levels', duration: '80h', isBestseller: true },
  { _id: '4', title: 'System Design for Senior Engineers', description: 'Design scalable systems like Netflix, Uber and WhatsApp. Ace your system design interviews', instructor: { name: 'Vikram Mehta' }, price: 1499, originalPrice: 6999, rating: 4.8, totalReviews: 1920, totalStudents: 8000, category: 'system-design', level: 'Advanced', duration: '35h', isNew: false },
  { _id: '5', title: 'Agentic AI & LLM Engineering', description: 'Build production-grade AI agents using LangChain, AutoGen, OpenAI and vector databases', instructor: { name: 'Dr. Sneha Gupta' }, price: 1999, originalPrice: 8999, rating: 4.9, totalReviews: 820, totalStudents: 3500, category: 'ai', level: 'Intermediate', duration: '40h', isNew: true },
  { _id: '6', title: 'Multi-Cloud Architecture Mastery', description: 'Master AWS, Azure & GCP together. Build resilient multi-cloud enterprise solutions', instructor: { name: 'Kunal Verma' }, price: 1799, originalPrice: 7999, rating: 4.7, totalReviews: 1100, totalStudents: 5500, category: 'multi-cloud', level: 'Advanced', duration: '48h' },
];

export default HomePage;
