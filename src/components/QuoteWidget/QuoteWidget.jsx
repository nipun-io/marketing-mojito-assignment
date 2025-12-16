import { useState, useEffect } from 'react';
import { FiRefreshCw, FiCamera } from 'react-icons/fi';
import { HiOutlineLightBulb } from 'react-icons/hi';
import { BsQuote, BsBook } from 'react-icons/bs';
import './QuoteWidget.css';

// Unsplash API configuration
const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const UNSPLASH_ENDPOINT = 'https://api.unsplash.com/photos/random';

const techContent = [
  // Tech Quotes
  { type: 'quote', text: "Any sufficiently advanced technology is indistinguishable from magic.", author: "Arthur C. Clarke", category: "Vision" },
  { type: 'quote', text: "The best way to predict the future is to invent it.", author: "Alan Kay", category: "Innovation" },
  { type: 'quote', text: "Talk is cheap. Show me the code.", author: "Linus Torvalds", category: "Action" },
  { type: 'quote', text: "First, solve the problem. Then, write the code.", author: "John Johnson", category: "Problem Solving" },
  { type: 'quote', text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House", category: "Clarity" },
  { type: 'quote', text: "Simplicity is the soul of efficiency.", author: "Austin Freeman", category: "Design" },
  { type: 'quote', text: "Make it work, make it right, make it fast.", author: "Kent Beck", category: "Process" },

  // Tech Facts
  { type: 'fact', text: "The first computer programmer was Ada Lovelace, who wrote algorithms for Charles Babbage's Analytical Engine in 1843.", category: "History" },
  { type: 'fact', text: "JavaScript was created in just 10 days by Brendan Eich in 1995.", category: "JavaScript" },
  { type: 'fact', text: "Python is named after Monty Python, not the snake. Guido van Rossum was a fan of the comedy group.", category: "Python" },
  { type: 'fact', text: "The first website ever created is still online: info.cern.ch, created by Tim Berners-Lee in 1991.", category: "Web" },
  { type: 'fact', text: "React was first deployed on Facebook's newsfeed in 2011 and Instagram in 2012.", category: "React" },
  { type: 'fact', text: "Git was created by Linus Torvalds in 2005 to manage Linux kernel development.", category: "Git" },
  { type: 'fact', text: "The term 'bug' was popularized when a moth was found in a Harvard computer in 1947.", category: "History" },
  { type: 'fact', text: "There are approximately 700 programming languages in existence today.", category: "Programming" },

  // Life Lessons for Developers
  { type: 'lesson', text: "Consistency beats intensity. Code a little every day.", category: "Habit" },
  { type: 'lesson', text: "Learn to read documentation. It's a superpower most developers underestimate.", category: "Growth" },
  { type: 'lesson', text: "Your first solution is rarely the best. Refactor, iterate, improve.", category: "Craft" },
  { type: 'lesson', text: "Take breaks. Some of the best solutions come when you step away from the keyboard.", category: "Wellness" },
  { type: 'lesson', text: "Teach what you learn. Teaching is the best way to solidify knowledge.", category: "Growth" },
  { type: 'lesson', text: "Imposter syndrome is normal. Even senior developers Google basic things.", category: "Mindset" },
];

function QuoteWidget() {
  const [content, setContent] = useState(null);
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Fetch random tech image from Unsplash
  const fetchUnsplashImage = async () => {
    if (!UNSPLASH_ACCESS_KEY) return;

    try {
      // Topics: technology, coding, computer, programming, abstract
      const query = content?.category || 'technology';
      const response = await fetch(`${UNSPLASH_ENDPOINT}?query=${query}&orientation=landscape`, {
        headers: {
          'Authorization': `Client-ID ${UNSPLASH_ACCESS_KEY}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setBackgroundImage({
          url: data.urls.regular,
          alt: data.alt_description,
          credit: data.user.name,
          creditLink: data.user.links.html
        });
        setImgError(false);
      } else {
        console.error('Unsplash API error:', response.status);
        setImgError(true);
      }
    } catch (error) {
      console.error('Failed to fetch Unsplash image:', error);
      setImgError(true);
    }
  };

  const getRandomContent = () => {
    const randomIndex = Math.floor(Math.random() * techContent.length);
    return techContent[randomIndex];
  };

  useEffect(() => {
    const newContent = getRandomContent();
    setContent(newContent);
  }, []);

  // Fetch image when content changes
  useEffect(() => {
    if (content) {
      fetchUnsplashImage();
    }
  }, [content]);

  const handleRefresh = () => {
    setIsAnimating(true);
    setTimeout(() => {
      const newContent = getRandomContent();
      setContent(newContent);
      setIsAnimating(false);
    }, 300);
  };

  if (!content) return null;

  const getTypeLabel = (type) => {
    switch (type) {
      case 'quote': return 'Tech Quote';
      case 'fact': return 'Did You Know?';
      case 'lesson': return 'Dev Life Lesson';
      default: return 'Insight';
    }
  };

  const getTypeClass = (type) => {
    switch (type) {
      case 'quote': return 'type-quote';
      case 'fact': return 'type-fact';
      case 'lesson': return 'type-lesson';
      default: return '';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'quote': return <BsQuote className="type-icon" />;
      case 'fact': return <HiOutlineLightBulb className="type-icon" />;
      case 'lesson': return <BsBook className="type-icon" />;
      default: return <HiOutlineLightBulb className="type-icon" />;
    }
  };

  return (
    <div className={`quote-widget ${getTypeClass(content.type)}`}>
      <div className="widget-header">
        <span className="widget-type">
          {getTypeIcon(content.type)}
          {getTypeLabel(content.type)}
        </span>
        <div className="header-right">
          {content.category && (
            <span className="widget-category">{content.category}</span>
          )}
          <button className="refresh-btn" onClick={handleRefresh} aria-label="Get new insight">
            <FiRefreshCw className={`refresh-icon ${isAnimating ? 'spinning' : ''}`} />
            <span className="refresh-text">New Insight</span>
          </button>
        </div>
      </div>

      <div className="widget-body">
        {backgroundImage && !imgError && (
          <div className="widget-image-container">
            <img src={backgroundImage.url} alt={backgroundImage.alt} className="widget-image" />
            <div className="photo-credit">
              <FiCamera className="camera-icon" />
              <span>
                <a href={`${backgroundImage.creditLink}?utm_source=CourseScout&utm_medium=referral`} target="_blank" rel="noopener noreferrer">{backgroundImage.credit}</a>
              </span>
            </div>
          </div>
        )}

        <div className={`widget-content ${isAnimating ? 'fade-out' : 'fade-in'}`}>
          {content.type === 'quote' ? (
            <>
              <blockquote>"{content.text}"</blockquote>
              <cite>— {content.author}</cite>
            </>
          ) : (
            <p className="content-text">{content.text}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuoteWidget;
