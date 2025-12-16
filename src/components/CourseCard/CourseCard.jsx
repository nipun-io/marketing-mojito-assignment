import { Link } from 'react-router-dom';
import { FiClock, FiArrowRight } from 'react-icons/fi';
import './CourseCard.css';

function CourseCard({ course }) {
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

    const getLevelBadge = (level) => {
        const badges = {
            'Beginner': { label: 'Beginner', class: 'level-beginner' },
            'Intermediate': { label: 'Intermediate', class: 'level-intermediate' },
            'Advanced': { label: 'Advanced', class: 'level-advanced' },
            'All Levels': { label: 'All Levels', class: 'level-all' }
        };
        return badges[level] || { label: level, class: '' };
    };

    const categoryStyle = getCategoryColor(course.category);
    const levelBadge = getLevelBadge(course.level);

    return (
        <article className="course-card">
            {course.thumbnail && (
                <div className={`card-thumbnail ${course.id === 46 ? 'contain-fit' : ''}`}>
                    <img
                        src={course.thumbnail}
                        alt={course.name}
                        loading="lazy"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%230d1117" width="100" height="100"/><text x="50" y="55" text-anchor="middle" fill="%2300ff88" font-size="30">📚</text></svg>';
                        }}
                    />
                    <div className="thumbnail-overlay"></div>
                </div>
            )}

            <div className="card-content">
                <div className="card-header">
                    <span
                        className="category-badge"
                        style={{
                            backgroundColor: categoryStyle.bg,
                            color: categoryStyle.text,
                            borderColor: categoryStyle.text
                        }}
                    >
                        {course.category}
                    </span>
                    <span className={`level-badge ${levelBadge.class}`}>
                        {levelBadge.label}
                    </span>
                </div>

                <h3 className="course-name">{course.name}</h3>
                <p className="course-description">{course.description}</p>

                {course.tags && (
                    <div className="course-tags">
                        {course.tags.split(',').slice(0, 3).map((tag, i) => (
                            <span key={i} className="tag">{tag.trim()}</span>
                        ))}
                    </div>
                )}

                <div className="card-footer">
                    <div className="course-meta">
                        <span className="duration">
                            <FiClock className="meta-icon" />
                            {course.duration}
                        </span>
                        {course.price && (
                            <span className="price">{course.price}</span>
                        )}
                    </div>
                    <Link to={`/course/${course.id}`} className="explore-btn">
                        Explore <FiArrowRight className="arrow" />
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default CourseCard;
