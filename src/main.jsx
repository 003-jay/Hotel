import { StrictMode, useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import HomePage from './HomePage'
import RoomsPage from './RoomsPage'
import RoomDetails from './RoomDetails'
import BookingPage from './BookingPage'
import ConfirmationPage from './ConfirmationPage'
import AdminPage from './AdminPage'
import AboutPage from './AboutPage'
import ContactPage from './ContactPage'
import ServicesPage from './ServicesPage'
import BlogPage from './BlogPage'
import BlogPostPage from './BlogPostPage'
import PrivacyPage from './PrivacyPage'
import TermsPage from './TermsPage'
import AIInsightsPage from './AIInsightsPage'
import AdminLogin from './AdminLogin'
import LoginPage from './LoginPage'
import GalleryPage from './GalleryPage'
import SpaServicesPage from './SpaServicesPage'
import DiningServicesPage from './DiningServicesPage'
import EventsServicesPage from './EventsServicesPage'
import ConciergeServicesPage from './ConciergeServicesPage'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Welcome from './Welcome.jsx'
import LoadingAnimation from './LoadingAnimation.jsx'
import { ThemeProvider } from './context/ThemeContext'


function App() {
  const [showLoading, setShowLoading] = useState(true)

  useEffect(() => {
    // Show loading animation for minimum duration
    const timer = setTimeout(() => {
      setShowLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden">
      <ThemeProvider>
        {showLoading && <LoadingAnimation onComplete={() => setShowLoading(false)} />}
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Welcome />} />
            <Route path='/home' element={<HomePage />} />
            <Route path='/rooms' element={<RoomsPage />} />
            <Route path='/room/:roomId' element={<RoomDetails />} />
            <Route path='/booking' element={<BookingPage />} />
            <Route path='/confirmation' element={<ConfirmationPage />} />
            <Route path='/admin' element={<AdminPage />} />
            <Route path='/admin-login' element={<AdminLogin />} />
            <Route path='/login' element={<LoginPage />} />
            <Route path='/about' element={<AboutPage />} />
            <Route path='/gallery' element={<GalleryPage />} />
            <Route path='/blog' element={<BlogPage />} />
            <Route path='/blog/:id' element={<BlogPostPage />} />
            <Route path='/ai-insights' element={<AIInsightsPage />} />
            <Route path='/privacy' element={<PrivacyPage />} />
            <Route path='/terms' element={<TermsPage />} />
            <Route path='/contact' element={<ContactPage />} />
            <Route path='/services' element={<ServicesPage />} />
            <Route path='/spa-services' element={<SpaServicesPage />} />
            <Route path='/dining-services' element={<DiningServicesPage />} />
            <Route path='/events-services' element={<EventsServicesPage />} />
            <Route path='/concierge-services' element={<ConciergeServicesPage />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
