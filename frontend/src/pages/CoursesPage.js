import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import CourseCard from '../components/CourseCard';
import './CoursesPage.css';

const categories = [
  { id: 'all', label: 'All Courses' },
  { id: 'cloud', label: '☁️ AWS Cloud' },
  { id: 'multi-cloud', label: '🌐 Multi Cloud' },
  { id: 'devops', label: '⚙️ DevOps' },
  { id: 'dsa', label: '🧮 DSA' },
  { id: 'system-design', label: '🏗️ System Design' },
  { id: 'ai', label: '🤖 Agentic AI' },
];

const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const sortOptions = ['Most Popular', 'Newest', 'Price: Low to High', 'Price: High to Low', 'Highest Rated'];

const allMockCourses = [
  { _id: '1', title: 'AWS Solutions Architect - Complete Guide', description: 'Master AWS services and pass the SAA-C03 certification exam with hands-on labs and real projects', instructor: { name: 'Rajesh Kumar' }, price: 999, originalPrice: 4999, rating: 4.9, totalReviews: 3420, totalStudents: 15000, category: 'cloud', level: 'Intermediate', duration: '42h', isBestseller: true },
  { _id: '2', title: 'AWS DevOps Engineer Professional', description: 'Deep dive into AWS DevOps services - CodePipeline, CodeBuild, ECS, EKS and more', instructor: { name: 'Rajesh Kumar' }, price: 1299, originalPrice: 5999, rating: 4.8, totalReviews: 1800, totalStudents: 8000, category: 'cloud', level: 'Advanced', duration: '38h' },
  { _id: '3', title: 'Complete DevOps Bootcamp 2024', description: 'Docker, Kubernetes, Jenkins, Terraform, Ansible and CI/CD pipelines from scratch', instructor: { name: 'Amit Patel' }, price: 1299, originalPrice: 5999, rating: 4.8, totalReviews: 2800, totalStudents: 12000, category: 'devops', level: 'Beginner', duration: '55h' },
  { _id: '4', title: 'Kubernetes Administrator (CKA) Prep', description: 'Complete preparation guide for CKA certification with 100+ practice questions', instructor: { name: 'Amit Patel' }, price: 899, originalPrice: 3999, rating: 4.7, totalReviews: 1200, totalStudents: 6000, category: 'devops', level: 'Intermediate', duration: '30h' },
  { _id: '5', title: 'DSA Master Course - Crack FAANG', description: 'Data structures, algorithms and 500+ LeetCode problems with solutions', instructor: { name: 'Priya Nair' }, price: 899, originalPrice: 3999, rating: 4.9, totalReviews: 5100, totalStudents: 25000, category: 'dsa', level: 'All Levels', duration: '80h', isBestseller: true },
  { _id: '6', title: 'Dynamic Programming Masterclass', description: 'Crack the hardest DP problems with patterns and templates used in top companies', instructor: { name: 'Priya Nair' }, price: 699, originalPrice: 2999, rating: 4.8, totalReviews: 2200, totalStudents: 10000, category: 'dsa', level: 'Advanced', duration: '25h' },
  { _id: '7', title: 'System Design for Senior Engineers', description: 'Design scalable systems like Netflix, Uber and WhatsApp. Ace your system design interviews', instructor: { name: 'Vikram Mehta' }, price: 1499, originalPrice: 6999, rating: 4.8, totalReviews: 1920, totalStudents: 8000, category: 'system-design', level: 'Advanced', duration: '35h' },
  { _id: '8', title: 'Agentic AI & LLM Engineering', description: 'Build production-grade AI agents using LangChain, AutoGen, OpenAI and vector databases', instructor: { name: 'Dr. Sneha Gupta' }, price: 1999, originalPrice: 8999, rating: 4.9, totalReviews: 820, totalStudents: 3500, category: 'ai', level: 'Intermediate', duration: '40h', isNew: true },
  { _id: '9', title: 'Multi-Cloud Architecture Mastery', description: 'Master AWS, Azure & GCP together. Build resilient multi-cloud enterprise solutions', instructor: { name: 'Kunal Verma' }, price: 1799, originalPrice: 7999, rating: 4.7, totalReviews: 1100, totalStudents: 5500, category: 'multi-cloud', level: 'Advanced', duration: '48h' },
];

const CoursesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [courses, setCourses] = useState(allMockCourses);
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');
  const [activeLevel, setActiveLevel] = useState('All');
  const [activeSort, setActiveSort] = useState('Most Popular');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    setActiveCategory(cat);
  }, [searchParams]);

  const filtered = courses.filter(c => {
    const matchCat = activeCategory === 'all' || c.category === activeCategory;
    const matchLevel = activeLevel === 'All' || c.level === activeLevel || c.level === 'All Levels';
    const matchSearch = !search || c.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchLevel && matchSearch;
  });

  const handleCategoryClick = (id) => {
    setActiveCategory(id);
    if (id === 'all') setSearchParams({});
    else setSearchParams({ category: id });
  };

  return (
    <div className="courses-page">
      <div className="courses-hero">
        <div className="container">
          <h1>All Courses</h1>
          <p>Explore {allMockCourses.length}+ courses across Cloud, DevOps, DSA, AI and more</p>
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="container courses-layout">
        {/* Sidebar Filters */}
        <aside className="courses-sidebar">
          <div className="filter-section">
            <h3>Categories</h3>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => handleCategoryClick(cat.id)}
              >
                {cat.label}
                <span className="count">{cat.id === 'all' ? allMockCourses.length : allMockCourses.filter(c => c.category === cat.id).length}</span>
              </button>
            ))}
          </div>

          <div className="filter-section">
            <h3>Level</h3>
            {levels.map(level => (
              <button
                key={level}
                className={`filter-btn ${activeLevel === level ? 'active' : ''}`}
                onClick={() => setActiveLevel(level)}
              >
                {level}
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="courses-main">
          <div className="courses-toolbar">
            <span className="results-count">{filtered.length} courses found</span>
            <select
              className="sort-select"
              value={activeSort}
              onChange={e => setActiveSort(e.target.value)}
            >
              {sortOptions.map(opt => <option key={opt}>{opt}</option>)}
            </select>
          </div>

          {filtered.length > 0 ? (
            <div className="courses-list-grid">
              {filtered.map(course => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <span>🔍</span>
              <h3>No courses found</h3>
              <p>Try different search terms or filters</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default CoursesPage;
