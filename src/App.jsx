import { useState, useMemo, useCallback, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { GoogleGenerativeAI } from '@google/generative-ai'
import Header from './components/Header/Header'
import CourseList from './components/CourseList/CourseList'
import CourseDetails from './components/CourseDetails/CourseDetails'
import QuoteWidget from './components/QuoteWidget/QuoteWidget'
import coursesData from './data/courses.json'
import './App.css'

// Initialize Gemini AI - API key from environment variable
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || ''
console.log(API_KEY)
// Lazy initialize genAI to avoid errors when key is not present
let genAI = null
if (API_KEY && API_KEY.length > 10) {
  try {
    genAI = new GoogleGenerativeAI(API_KEY)
  } catch (err) {
    console.error('Failed to initialize Gemini AI:', err)
  }
}

function HomePage({
  searchTerm,
  setSearchTerm,
  displayedCourses,
  onAiSearch,
  isAiLoading,
  isAiMode,
  aiError
}) {
  return (
    <>
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onAiSearch={onAiSearch}
        isAiLoading={isAiLoading}
        isAiMode={isAiMode}
      />
      <main className="main-content">
        <QuoteWidget />
        {aiError && (
          <div className="ai-error-banner">
            <span>⚠️ {aiError}</span>
          </div>
        )}
        <CourseList
          courses={displayedCourses}
          searchTerm={searchTerm}
          isAiMode={isAiMode}
        />
      </main>
    </>
  )
}

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [aiResults, setAiResults] = useState(null)
  const [isAiLoading, setIsAiLoading] = useState(false)
  const [aiError, setAiError] = useState(null)
  const [previousSearchTerm, setPreviousSearchTerm] = useState('')

  // Reset AI results when search term changes (user types something new)
  useEffect(() => {
    if (searchTerm !== previousSearchTerm) {
      setAiResults(null)
      setAiError(null)
      setPreviousSearchTerm(searchTerm)
    }
  }, [searchTerm, previousSearchTerm])

  // Local filtering (instant)
  const filteredCourses = useMemo(() => {
    if (!searchTerm.trim()) {
      return coursesData
    }

    const lowerSearchTerm = searchTerm.toLowerCase()
    return coursesData.filter(course =>
      course.name.toLowerCase().includes(lowerSearchTerm) ||
      course.category.toLowerCase().includes(lowerSearchTerm) ||
      (course.tags && course.tags.toLowerCase().includes(lowerSearchTerm))
    )
  }, [searchTerm])

  // AI-powered semantic search
  const handleAiSearch = useCallback(async () => {
    if (!searchTerm.trim()) {
      setAiError('Please enter a search term first')
      return
    }

    // Check if API key is configured
    if (!API_KEY || API_KEY.length < 10) {
      setAiError('AI Search requires a Gemini API key. Add VITE_GEMINI_API_KEY to your .env file.')
      console.error('Gemini API key not configured or invalid.')
      return
    }

    if (!genAI) {
      setAiError('Failed to initialize AI. Please check your API key.')
      return
    }

    setIsAiLoading(true)
    setAiError(null)

    try {
      const model = genAI.getGenerativeModel({ model: 'models/gemini-2.0-flash-exp' })

      // Create a simplified course list for the prompt (limit to avoid token limits)
      const courseList = coursesData.slice(0, 50).map(c => ({
        id: c.id,
        name: c.name,
        category: c.category,
        level: c.level,
        tags: c.tags ? c.tags.substring(0, 100) : ''
      }))

      const prompt = `You are a course recommendation AI. Given the user's search query and a list of courses, return ONLY a JSON array of course IDs that semantically match the query.

User Query: "${searchTerm}"

Consider:
- Semantic meaning (e.g., "coding for kids" → beginner-friendly courses)
- Related technologies (e.g., "web development" → React, Angular, Node.js courses)
- Skill levels implied (e.g., "advanced" → intermediate/advanced courses)
- Career goals (e.g., "become a data scientist" → Python, ML, Data Science courses)

Courses:
${JSON.stringify(courseList)}

Return ONLY a JSON array of matching course IDs, ordered by relevance. Example: [5, 12, 3, 8]
If no courses match, return an empty array: []

Response (JSON array only):`

      const result = await model.generateContent(prompt)

      if (!result || !result.response) {
        throw new Error('No response from AI')
      }

      const response = result.response
      const text = response.text()

      if (!text) {
        throw new Error('Empty response from AI')
      }

      // Extract JSON array from response - improved regex
      const cleanText = text.trim()
      const jsonMatch = cleanText.match(/\[[\d,\s]*\]/)

      if (jsonMatch) {
        const ids = JSON.parse(jsonMatch[0])
        if (Array.isArray(ids)) {
          setAiResults(ids)
          if (ids.length === 0) {
            setAiError('No matching courses found. Try a different query.')
          }
        } else {
          throw new Error('Invalid response format')
        }
      } else {
        // Try to find any array pattern
        console.warn('Could not parse AI response:', cleanText)
        setAiError('Could not understand AI response. Try again.')
        setAiResults([])
      }
    } catch (error) {
      console.error('AI Search error:', error)
      console.error('Error name:', error.name)
      console.error('Error message:', error.message)

      let errorMessage = 'AI Search failed. '

      if (error.message?.includes('API_KEY') || error.message?.includes('API key')) {
        errorMessage += 'Invalid API key. Check your VITE_GEMINI_API_KEY.'
      } else if (error.message?.includes('quota') || error.message?.includes('429')) {
        errorMessage += 'API quota exceeded. Try again later.'
      } else if (error.message?.includes('CORS') || error.message?.includes('Failed to fetch') || error.name === 'TypeError') {
        errorMessage += 'Request blocked. Try refreshing the page.'
      } else if (error.message?.includes('network') || error.message?.includes('NetworkError')) {
        errorMessage += 'Network error. Check your connection.'
      } else if (error.message?.includes('blocked') || error.message?.includes('safety')) {
        errorMessage += 'Content was blocked by safety filters.'
      } else {
        errorMessage += error.message || 'Please try again.'
      }

      setAiError(errorMessage)
      setAiResults(null)
    } finally {
      setIsAiLoading(false)
    }
  }, [searchTerm])

  // Determine which courses to display
  const displayedCourses = useMemo(() => {
    if (aiResults !== null && Array.isArray(aiResults)) {
      // AI mode: filter courses by AI-returned IDs, maintaining order
      const courses = aiResults
        .map(id => coursesData.find(c => c.id === id))
        .filter(Boolean)
      return courses
    }
    // Local mode: use instant filtering
    return filteredCourses
  }, [aiResults, filteredCourses])

  const isAiMode = aiResults !== null

  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                displayedCourses={displayedCourses}
                onAiSearch={handleAiSearch}
                isAiLoading={isAiLoading}
                isAiMode={isAiMode}
                aiError={aiError}
              />
            }
          />
          <Route path="/course/:courseId" element={<CourseDetails />} />
        </Routes>
        <footer className="footer">
          <p>© 2024 CourseScout. Built with <span className="heart">❤️</span> for developers.</p>
          <p className="disclaimer">* Prices shown are indicative and may vary. Please check the actual course website for current pricing.</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
