import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiClock, FiGlobe } from 'react-icons/fi';
import { HiOutlineAcademicCap } from 'react-icons/hi';
import coursesData from '../../data/courses.json';
import './CourseDetails.css';

function CourseDetails() {
    const { courseId } = useParams();
    const course = coursesData.find(c => c.id === parseInt(courseId));

    if (!course) {
        return (
            <div className="course-details-container">
                <div className="not-found">
                    <HiOutlineAcademicCap className="not-found-icon" />
                    <h2>Course Not Found</h2>
                    <p>The course you're looking for doesn't exist.</p>
                    <Link to="/" className="back-link">
                        <FiArrowLeft /> Back to Courses
                    </Link>
                </div>
            </div>
        );
    }

    const getCategoryColor = (category) => {
        const colors = {
            'Programming': { bg: 'rgba(0, 255, 136, 0.15)', text: '#00ff88' },
            'Frontend': { bg: 'rgba(0, 212, 255, 0.15)', text: '#00d4ff' },
            'Backend': { bg: 'rgba(189, 147, 249, 0.15)', text: '#bd93f9' },
            'Full Stack': { bg: 'rgba(255, 121, 198, 0.15)', text: '#ff79c6' },
            'Data Science': { bg: 'rgba(241, 250, 140, 0.15)', text: '#f1fa8c' },
            'Cloud': { bg: 'rgba(255, 184, 108, 0.15)', text: '#ffb86c' },
            'Database': { bg: 'rgba(139, 233, 253, 0.15)', text: '#8be9fd' },
            'Mobile': { bg: 'rgba(80, 250, 123, 0.15)', text: '#50fa7b' }
        };
        return colors[category] || { bg: 'rgba(139, 233, 253, 0.15)', text: '#8be9fd' };
    };

    const getLevelInfo = (level) => {
        const badges = {
            'Beginner': { color: '#50fa7b' },
            'Intermediate': { color: '#ffb86c' },
            'Advanced': { color: '#ff5555' },
            'All Levels': { color: '#8be9fd' }
        };
        return badges[level] || { color: '#8be9fd' };
    };

    const categoryStyle = getCategoryColor(course.category);
    const levelInfo = getLevelInfo(course.level);

    return (
        <div className="course-details-container">
            <Link to="/" className="back-link">
                <FiArrowLeft /> Back to Courses
            </Link>

            <article className="course-details">
                <header className="details-header">
                    <span
                        className="category-tag"
                        style={{ backgroundColor: categoryStyle.bg, color: categoryStyle.text, borderColor: categoryStyle.text }}
                    >
                        {course.category}
                    </span>
                    <h1 className="course-title">{course.name}</h1>
                    {course.tags && (
                        <div className="details-tags">
                            {course.tags.split(',').map((tag, i) => (
                                <span key={i} className="tag">{tag.trim()}</span>
                            ))}
                        </div>
                    )}
                </header>

                <div className="details-content">
                    <div className="details-main">
                        <section className="description-section">
                            <h2>About This Course</h2>
                            <p>{course.description}</p>
                        </section>

                        <section className="what-you-learn">
                            <h2>What You'll Learn</h2>
                            <ul>
                                <li>Comprehensive understanding of {course.category.toLowerCase()} concepts</li>
                                <li>Hands-on projects and real-world applications</li>
                                <li>Best practices and industry standards</li>
                                <li>Career-ready skills and portfolio pieces</li>
                            </ul>
                        </section>
                    </div>

                    <aside className="details-sidebar">
                        <div className="info-card">
                            <div className="info-item">
                                <span className="info-label">Duration</span>
                                <span className="info-value">
                                    <FiClock /> {course.duration}
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Level</span>
                                <span className="info-value" style={{ color: levelInfo.color }}>
                                    <HiOutlineAcademicCap /> {course.level}
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Language</span>
                                <span className="info-value">
                                    <FiGlobe /> {course.language || 'English'}
                                </span>
                            </div>
                            {course.price && (
                                <div className="info-item price-item">
                                    <span className="info-label">Price</span>
                                    <span className="info-value price-value">{course.price}</span>
                                </div>
                            )}
                            {course.link && (
                                <a
                                    href={course.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="enroll-button"
                                >
                                    Enroll Now
                                </a>
                            )}
                        </div>
                    </aside>
                </div>
            </article>
        </div>
    );
}

export default CourseDetails;
