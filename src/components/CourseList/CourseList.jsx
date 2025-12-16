import { useState, useEffect } from 'react';
import { HiOutlineSparkles } from 'react-icons/hi';
import { FiSearch } from 'react-icons/fi';
import CourseCard from '../CourseCard/CourseCard';
import './CourseList.css';

const COURSES_PER_PAGE = 10;

function CourseList({ courses, searchTerm, isAiMode }) {
    const [visibleCount, setVisibleCount] = useState(COURSES_PER_PAGE);

    // Reset visible count when search term or courses change
    useEffect(() => {
        setVisibleCount(COURSES_PER_PAGE);
    }, [searchTerm, courses.length]);

    const visibleCourses = courses.slice(0, visibleCount);
    const hasMore = visibleCount < courses.length;

    const handleLoadMore = () => {
        setVisibleCount(prev => Math.min(prev + COURSES_PER_PAGE, courses.length));
    };

    if (courses.length === 0) {
        return (
            <section className="course-list-section">
                <div className="empty-state">
                    <FiSearch className="empty-icon" />
                    <h3>No courses found</h3>
                    <p>
                        No results for <span className="search-term">"{searchTerm}"</span>
                    </p>
                    {isAiMode && (
                        <p className="empty-hint">Try a different query or use regular search</p>
                    )}
                </div>
            </section>
        );
    }

    return (
        <section className="course-list-section">
            <div className="section-header">
                <h2 className="section-title">
                    {isAiMode ? (
                        <>
                            <HiOutlineSparkles className="ai-title-icon" />
                            AI Recommendations
                        </>
                    ) : searchTerm ? (
                        `Results for "${searchTerm}"`
                    ) : (
                        'Explore Courses'
                    )}
                </h2>
                <span className="results-count">
                    {courses.length} {courses.length === 1 ? 'course' : 'courses'}
                </span>
            </div>

            <div className="courses-grid">
                {visibleCourses.map((course, index) => (
                    <CourseCard
                        key={course.id}
                        course={course}
                        isAiRecommended={isAiMode}
                        rank={isAiMode ? index + 1 : null}
                    />
                ))}
            </div>

            {hasMore && (
                <div className="load-more-container">
                    <button className="load-more-btn" onClick={handleLoadMore}>
                        <span className="btn-text">Load More</span>
                    </button>
                </div>
            )}
        </section>
    );
}

export default CourseList;
