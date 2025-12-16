# CourseScout 🧭

CourseScout is a modern, tech-savvy course discovery platform designed to help developers find their next learning path. It features a hybrid search system combining instant local filtering with AI-powered semantic recommendations.

![CourseScout Home](./screenshots/home.png)

## 🚀 Live Demo

[View Live Demo](#) _(Add your Vercel URL here)_

## ✨ Features

- **Hybrid Search System**:
  - ⚡ **Instant Search**: Real-time filtering by name, category, and tags.
  - 🧠 **AI Recommendations**: Powered by **Google Gemini AI**, understanding natural language queries (e.g., "courses for beginners in web dev").
- **Smart Quote Widget**:
  - Displays tech quotes, facts, and developer life lessons.
  - 📸 **Dynamic Backgrounds**: Fetches relevant high-quality images using the **Unsplash API**.
- **Modern UI/UX**:
  - Dark "Cyberpunk" aesthetic with neon accents.
  - Glassmorphism effects and smooth transitions.
  - Fully responsive design for all devices.
- **Detailed Course Views**: Comprehensive course information with routing.

## 🛠️ Tech Stack & APIs

### Core Stack

- **Framework**: [React](https://reactjs.org/) (Vite)
- **Styling**: Vanilla CSS (Variables, Flexbox/Grid, Glassmorphism)
- **Routing**: React Router DOM v6
- **Icons**: React Icons (Feather, Heroicons, Bootstrap)

### External APIs

1.  **Google Gemini API**:
    - Used for the "Ask AI" feature.
    - Processes natural language to find semantically related courses.
    - Model: `gemini-1.5-flash-latest` / `gemini-pro`.
2.  **Unsplash API**:
    - Used in the `QuoteWidget`.
    - Fetches random landscape photos related to technology, coding, and motivation.

## ⚙️ Setup Instructions

Follow these steps to run the project locally.

### 1. Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### 2. Clone the Repository

```bash
git clone https://github.com/nipun-io/marketing-mojito-assignment.git
cd course-finder
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configuration

Create a `.env` file in the root directory and add your API keys:

```bash
# .env

# Google Gemini API Key (for AI Search)
# Get it here: https://makersuite.google.com/app/apikey
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# Unsplash Access Key (for Quote Widget images)
# Get it here: https://unsplash.com/developers
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
```

### 5. Run the Application

```bash
npm run dev
```

The app will open at `http://localhost:5173`.

## 🏗️ How It Was Built

1.  **Component Architecture**:

    - `App`: Main layout and state manager for global search.
    - `Header`: Contains the hybrid search bar (Input + AI Button).
    - `CourseList`: Displays grid of `CourseCard` components with lazy loading.
    - `QuoteWidget`: Self-contained widget managing its own API states for quotes and images.
    - `CourseDetails`: routed page for deep-diving into content.

2.  **State Management**:

    - `useState` & `useEffect` for local UI states and API data fetching.
    - `useMemo` for efficient filtering of the course list.
    - `useCallback` for optimizing search handlers.

3.  **Performance Optimization**:
    - **Lazy Loading**: Courses are rendered in batches to improve initial load time.
    - **Debouncing/memoization**: Search filtering is optimized to prevent lag.

---

Built with ❤️ for the Marketing Mojito Assignment.
