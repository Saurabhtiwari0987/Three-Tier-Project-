import React from 'react';
import { Link } from 'react-router-dom';
import './CourseCard.css';

const CourseCard = ({ course }) => {
  const {
    _id,
    title,
    description,
    instructor,
    price,
    originalPrice,
    rating,
    totalReviews,
    totalStudents,
    thumbnail,
    category,
    level,
    duration,
    isBestseller,
    isNew
  } = course;

  const categoryColors = {
    'cloud': '#3b82f6',
    'devops': '#f59e0b',
    'dsa': '#10b981',
    'system-design': '#8b5cf6',
    'ai': '#ec4899',
    'multi-cloud': '#06b6d4'
  };

  const color = categoryColors[category] || '#6c63ff';

  return (
    <Link to={`/courses/${_id}`} className="course-card">
      <div className="course-thumbnail">
        {thumbnail ? (
          <img src={thumbnail} alt={title} />
        ) : (
          <div className="thumbnail-placeholder" style={{ background: `linear-gradient(135deg, ${color}22, ${color}44)` }}>
            <div className="course-icon" style={{ color }}>
              {getCategoryIcon(category)}
            </div>
          </div>
        )}
        {isBestseller && <span className="badge-tag bestseller">Bestseller</span>}
        {isNew && <span className="badge-tag new-tag">New</span>}
        <div className="card-category" style={{ background: `${color}22`, color, borderColor: `${color}44` }}>
          {category?.replace('-', ' ').toUpperCase()}
        </div>
      </div>

      <div className="course-body">
        <h3 className="course-title">{title}</h3>
        <p className="course-desc">{description?.substring(0, 80)}...</p>
        <p className="course-instructor">by {instructor?.name || 'Codekerdos Team'}</p>

        <div className="course-meta">
          <span className="rating">⭐ {rating?.toFixed(1) || '4.8'}</span>
          <span className="reviews">({totalReviews || 0})</span>
          <span className="students">• {totalStudents?.toLocaleString() || 0} students</span>
        </div>

        <div className="course-footer">
          <div className="course-info">
            <span>{level || 'All Levels'}</span>
            <span>•</span>
            <span>{duration || '20h'}</span>
          </div>
          <div className="course-price">
            <span className="price">₹{price?.toLocaleString() || '999'}</span>
            {originalPrice && <span className="original-price">₹{originalPrice?.toLocaleString()}</span>}
          </div>
        </div>
      </div>
    </Link>
  );
};

const getCategoryIcon = (category) => {
  const icons = {
    'cloud': '☁️',
    'devops': '⚙️',
    'dsa': '🧮',
    'system-design': '🏗️',
    'ai': '🤖',
    'multi-cloud': '🌐'
  };
  return icons[category] || '📚';
};

export default CourseCard;
