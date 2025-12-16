import { FiSearch, FiCompass } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import './Header.css';

function Header({ searchTerm, onSearchChange, onAiSearch, isAiLoading, isAiMode }) {
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && searchTerm.trim()) {
            onAiSearch();
        }
    };

    return (
        <header className="header">
            <div className="header-container">
                <a href="/" className="logo">
                    <FiCompass className="logo-icon" />
                    <span className="logo-text">
                        Course<span>Scout</span>
                    </span>
                </a>

                <div className="search-container">
                    <div className="search-wrapper">
                        <FiSearch className="search-icon" />
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search courses, technologies, topics..."
                            value={searchTerm}
                            onChange={(e) => onSearchChange(e.target.value)}
                            onKeyDown={handleKeyDown}
                            aria-label="Search courses"
                        />
                        <button
                            className={`ai-search-btn ${isAiMode ? 'active' : ''}`}
                            onClick={onAiSearch}
                            disabled={isAiLoading || !searchTerm.trim()}
                            title="Ask AI for smart recommendations"
                        >
                            {isAiLoading ? (
                                <AiOutlineLoading3Quarters className="loading-spinner" />
                            ) : (
                                <HiOutlineSparkles className="ai-icon" />
                            )}
                            <span className="ai-btn-text">Ask AI</span>
                        </button>
                    </div>
                    {isAiMode && (
                        <div className="ai-mode-indicator">
                            <HiOutlineSparkles /> AI-powered results
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}

export default Header;
