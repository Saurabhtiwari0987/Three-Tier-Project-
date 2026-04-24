import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './DashboardPage.css';

const enrolledCourses = [
  { _id: '1', title: 'AWS Solutions Architect', progress: 65, category: 'cloud', icon: '☁️', color: '#3b82f6', lastWatched: 'VPC & Networking - Lecture 12' },
  { _id: '5', title: 'DSA Master Course - Crack FAANG', progress: 30, category: 'dsa', icon: '🧮', color: '#10b981', lastWatched: 'Binary Trees - Lecture 8' },
];

const DashboardPage = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="dashboard-page">
        <div className="container" style={{ textAlign: 'center', paddingTop: '200px' }}>
          <h2>Please <Link to="/login" style={{ color: 'var(--primary)' }}>log in</Link> to view your dashboard</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1>Welcome back, {user.name?.split(' ')[0]} 👋</h1>
            <p>Continue where you left off</p>
          </div>
          <Link to="/courses" className="btn-primary">Browse More Courses</Link>
        </div>

        <div className="dashboard-stats">
          {[
            { label: 'Courses Enrolled', value: '2', icon: '📚' },
            { label: 'Hours Learned', value: '28h', icon: '⏱️' },
            { label: 'Certificates', value: '0', icon: '🏆' },
            { label: 'Streak', value: '5 days', icon: '🔥' },
          ].map(stat => (
            <div key={stat.label} className="dash-stat-card">
              <span className="dash-stat-icon">{stat.icon}</span>
              <span className="dash-stat-value">{stat.value}</span>
              <span className="dash-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        <h2 className="section-label">My Courses</h2>
        <div className="enrolled-grid">
          {enrolledCourses.map(course => (
            <div key={course._id} className="enrolled-card">
              <div className="enrolled-icon" style={{ background: `${course.color}20`, color: course.color }}>
                {course.icon}
              </div>
              <div className="enrolled-info">
                <h3>{course.title}</h3>
                <p>Last watched: {course.lastWatched}</p>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${course.progress}%`, background: course.color }}></div>
                </div>
                <span className="progress-text">{course.progress}% complete</span>
              </div>
              <Link to={`/courses/${course._id}`} className="btn-primary" style={{ padding: '10px 20px', fontSize: '13px', whiteSpace: 'nowrap' }}>
                Continue →
              </Link>
            </div>
          ))}
        </div>

        <div className="dashboard-cta">
          <h3>Unlock All 100+ Courses</h3>
          <p>Upgrade to Pro and get unlimited access to every course on Codekerdos</p>
          <Link to="/pricing" className="btn-primary">Upgrade to Pro — ₹999/mo</Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
