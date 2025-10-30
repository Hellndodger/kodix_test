import { Routes, Route } from 'react-router-dom'
import BlogArticlePage from './pages/BlogArticlePage'
import SignUpPage from './pages/SignupPage'
import SignInPage from './pages/SigninPage'
import BlogInfo from './pages/BlogInfo'

import './App.css'

/**
 * App
 *
 * Root application routes. Keep routing simple here and move complex layout logic
 * into page-level components.
 */
function App() {
  return (
    <Routes>
      <Route path="/" element={<BlogArticlePage />} />
      <Route path="/Signup" element={<SignUpPage />} />
      <Route path="/Signin" element={<SignInPage />} />
      <Route path="/BlogInfo/:id" element={<BlogInfo />} />
    </Routes>
  )
}

export default App
