import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from './context/ThemeContext'
import ThemeToggle from './components/ThemeToggle'
import BrandLogo from './components/BrandLogo'
import LiveChat from './components/LiveChat'

const AIInsightsPage = () => {
  const { isDark } = useTheme()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [isLoading, setIsLoading] = useState(true)
  const [insights, setInsights] = useState(null)

  useEffect(() => {
    // Simulate AI data loading
    setTimeout(() => {
      setInsights(generateAIInsights())
      setIsLoading(false)
    }, 1500)
  }, [])

  const generateAIInsights = () => {
    return {
      lastUpdated: new Date().toLocaleString(),
      totalInteractions: 2847,
      aiAccuracy: 94.2,
      
      topFAQs: [
        { question: "What are your room prices?", count: 342, trend: "+12%" },
        { question: "Do you have ocean view rooms?", count: 298, trend: "+8%" },
        { question: "What amenities are included?", count: 267, trend: "+15%" },
        { question: "Can I cancel my booking?", count: 234, trend: "-3%" },
        { question: "Do you offer airport pickup?", count: 189, trend: "+22%" },
        { question: "What time is check-in?", count: 156, trend: "+5%" },
        { question: "Is breakfast included?", count: 143, trend: "+18%" },
        { question: "Do you have a spa?", count: 128, trend: "+9%" }
      ],

      recommendedRooms: [
        { room: "Deluxe Ocean Suite", recommendations: 156, bookingRate: "68%", trend: "+15%" },
        { room: "Executive Business Room", recommendations: 134, bookingRate: "72%", trend: "+8%" },
        { room: "Presidential Suite", recommendations: 89, bookingRate: "45%", trend: "+25%" },
        { room: "Standard Deluxe Room", recommendations: 87, bookingRate: "81%", trend: "+12%" },
        { room: "Family Suite", recommendations: 76, bookingRate: "63%", trend: "+18%" }
      ],

      popularDates: [
        { period: "Dec 20-27, 2024", bookings: 89, reason: "Holiday Season" },
        { period: "Jan 15-22, 2025", bookings: 67, reason: "Business Conference" },
        { period: "Feb 14-16, 2025", bookings: 54, reason: "Valentine's Weekend" },
        { period: "Mar 8-15, 2025", bookings: 43, reason: "Spring Break" },
        { period: "Apr 22-29, 2025", bookings: 38, reason: "Easter Holiday" }
      ],

      detectedIssues: [
        { 
          issue: "WiFi Speed Complaints", 
          severity: "Medium", 
          mentions: 23, 
          trend: "+45%",
          suggestion: "Upgrade internet infrastructure in rooms 201-220"
        },
        { 
          issue: "Pool Temperature Too Cold", 
          severity: "Low", 
          mentions: 18, 
          trend: "+12%",
          suggestion: "Increase pool heating during winter months"
        },
        { 
          issue: "Breakfast Variety Limited", 
          severity: "Medium", 
          mentions: 15, 
          trend: "+8%",
          suggestion: "Add more vegetarian and gluten-free options"
        },
        { 
          issue: "Elevator Wait Times", 
          severity: "Low", 
          mentions: 12, 
          trend: "-5%",
          suggestion: "Optimize elevator scheduling during peak hours"
        }
      ],

      sentimentAnalysis: {
        overall: 4.6,
        categories: [
          { category: "Room Quality", score: 4.8, trend: "+0.2" },
          { category: "Staff Service", score: 4.7, trend: "+0.1" },
          { category: "Cleanliness", score: 4.9, trend: "+0.3" },
          { category: "Location", score: 4.5, trend: "0.0" },
          { category: "Amenities", score: 4.4, trend: "+0.1" },
          { category: "Value for Money", score: 4.3, trend: "-0.1" }
        ],
        recentFeedback: [
          { text: "Absolutely loved the ocean view suite! Staff was incredible.", sentiment: "Positive", score: 4.9 },
          { text: "Room was clean but WiFi was slow in the evening.", sentiment: "Mixed", score: 3.8 },
          { text: "Best hotel experience ever! Will definitely return.", sentiment: "Positive", score: 5.0 },
          { text: "Great location but breakfast could be better.", sentiment: "Mixed", score: 4.2 }
        ]
      },

      aiLearning: {
        newPatterns: [
          "Guests booking ocean view rooms stay 2.3 days longer on average",
          "Business travelers prefer rooms on floors 8-12 for better WiFi",
          "Couples booking for anniversaries prefer suites with balconies",
          "Family bookings increase 40% during school holidays"
        ],
        improvements: [
          "AI now detects room preferences from conversation tone",
          "Price estimation accuracy improved by 12% this week",
          "Recommendation engine updated with seasonal preferences",
          "Added multilingual support for Spanish and French queries"
        ]
      }
    }
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'faqs', label: 'Top FAQs', icon: '❓' },
    { id: 'recommendations', label: 'Room Recommendations', icon: '🏨' },
    { id: 'bookings', label: 'Booking Patterns', icon: '📅' },
    { id: 'issues', label: 'Detected Issues', icon: '⚠️' },
    { id: 'sentiment', label: 'Sentiment Analysis', icon: '😊' }
  ]

  if (isLoading) {
    return (
      <div className={`min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-slate-900' : 'bg-gray-50'
      }`}>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className={`text-lg ${isDark ? 'text-white' : 'text-slate-800'}`}>
              Loading AI Insights...
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Fixed Header */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        isDark ? 'bg-slate-900/95' : 'bg-blue-800/95'
      } backdrop-blur-sm border-b ${
        isDark ? 'border-amber-400/20' : 'border-blue-200/50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <button
                onClick={() => navigate('/admin')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  isDark ? 'text-white hover:text-amber-400 hover:bg-amber-400/10' : 'text-white hover:text-blue-200 hover:bg-blue-200/10'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
                Back to Admin
              </button>
              <BrandLogo />
              <nav className="hidden md:flex space-x-6">
                <button onClick={() => navigate('/')} className={`transition-colors ${
                  isDark ? 'text-white hover:text-amber-400' : 'text-white hover:text-blue-200'
                }`}>
                  Home
                </button>
                <button onClick={() => navigate('/rooms')} className={`transition-colors ${
                  isDark ? 'text-white hover:text-amber-400' : 'text-white hover:text-blue-200'
                }`}>
                  Rooms
                </button>
                <button onClick={() => navigate('/about')} className={`transition-colors ${
                  isDark ? 'text-white hover:text-amber-400' : 'text-white hover:text-blue-200'
                }`}>
                  About
                </button>
                <button onClick={() => navigate('/contact')} className={`transition-colors ${
                  isDark ? 'text-white hover:text-amber-400' : 'text-white hover:text-blue-200'
                }`}>
                  Contact
                </button>
                <button onClick={() => navigate('/blog')} className={`transition-colors ${
                  isDark ? 'text-white hover:text-amber-400' : 'text-white hover:text-blue-200'
                }`}>
                  Blog
                </button>
                <span className={`font-semibold ${
                  isDark ? 'text-amber-400' : 'text-blue-200'
                }`}>
                  AI Insights
                </span>
              </nav>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className={`min-h-screen transition-colors duration-300 pt-24 ${
        isDark ? 'bg-slate-900' : 'bg-gray-50'
      }`}>
        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-white text-xl font-bold">🤖</span>
            </div>
            <div>
              <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                AI Insights Dashboard
              </h1>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                What our AI learns daily from guest interactions
              </p>
            </div>
          </div>
          
          <div className={`p-4 rounded-lg ${
            isDark ? 'bg-amber-400/10 border border-amber-400/20' : 'bg-blue-50 border border-blue-200'
          }`}>
            <p className={`text-sm ${isDark ? 'text-amber-300' : 'text-blue-700'}`}>
              Last updated: {insights.lastUpdated} | Total interactions: {insights.totalInteractions.toLocaleString()} | AI Accuracy: {insights.aiAccuracy}%
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? isDark
                      ? 'bg-amber-400 text-slate-900'
                      : 'bg-blue-600 text-white'
                    : isDark
                      ? 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className={`p-6 rounded-xl ${
                isDark ? 'bg-slate-800 border border-amber-400/20' : 'bg-white border border-gray-200'
              }`}>
                <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                  🔥 Most Asked Question
                </h3>
                <p className={`text-2xl font-bold ${isDark ? 'text-amber-400' : 'text-blue-600'}`}>
                  "Room Prices"
                </p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  342 times this week (+12%)
                </p>
              </div>

              <div className={`p-6 rounded-xl ${
                isDark ? 'bg-slate-800 border border-amber-400/20' : 'bg-white border border-gray-200'
              }`}>
                <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                  🏆 Top Recommended Room
                </h3>
                <p className={`text-2xl font-bold ${isDark ? 'text-amber-400' : 'text-blue-600'}`}>
                  Deluxe Ocean Suite
                </p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  68% booking rate
                </p>
              </div>

              <div className={`p-6 rounded-xl ${
                isDark ? 'bg-slate-800 border border-amber-400/20' : 'bg-white border border-gray-200'
              }`}>
                <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                  ⚠️ Top Issue Detected
                </h3>
                <p className={`text-2xl font-bold text-orange-500`}>
                  WiFi Speed
                </p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  23 mentions (+45%)
                </p>
              </div>
            </div>
          )}

          {activeTab === 'faqs' && (
            <div className={`p-6 rounded-xl ${
              isDark ? 'bg-slate-800 border border-amber-400/20' : 'bg-white border border-gray-200'
            }`}>
              <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                Top FAQ Questions This Week
              </h3>
              <div className="space-y-4">
                {insights.topFAQs.map((faq, index) => (
                  <div key={index} className={`p-4 rounded-lg ${
                    isDark ? 'bg-slate-700/50' : 'bg-gray-50'
                  }`}>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className={`font-semibold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                          {index + 1}. {faq.question}
                        </p>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          Asked {faq.count} times
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        faq.trend.startsWith('+') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {faq.trend}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'recommendations' && (
            <div className={`p-6 rounded-xl ${
              isDark ? 'bg-slate-800 border border-amber-400/20' : 'bg-white border border-gray-200'
            }`}>
              <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                AI Room Recommendation Performance
              </h3>
              <div className="space-y-4">
                {insights.recommendedRooms.map((room, index) => (
                  <div key={index} className={`p-4 rounded-lg ${
                    isDark ? 'bg-slate-700/50' : 'bg-gray-50'
                  }`}>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className={`font-semibold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                          {room.room}
                        </p>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {room.recommendations} recommendations • {room.bookingRate} booking rate
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        room.trend.startsWith('+') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {room.trend}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className={`p-6 rounded-xl ${
              isDark ? 'bg-slate-800 border border-amber-400/20' : 'bg-white border border-gray-200'
            }`}>
              <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                Popular Booking Dates & Patterns
              </h3>
              <div className="space-y-4">
                {insights.popularDates.map((date, index) => (
                  <div key={index} className={`p-4 rounded-lg ${
                    isDark ? 'bg-slate-700/50' : 'bg-gray-50'
                  }`}>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className={`font-semibold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                          {date.period}
                        </p>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {date.reason}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        isDark ? 'bg-amber-400/20 text-amber-300' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {date.bookings} bookings
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'issues' && (
            <div className={`p-6 rounded-xl ${
              isDark ? 'bg-slate-800 border border-amber-400/20' : 'bg-white border border-gray-200'
            }`}>
              <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                AI-Detected Issues & Suggestions
              </h3>
              <div className="space-y-4">
                {insights.detectedIssues.map((issue, index) => (
                  <div key={index} className={`p-4 rounded-lg border-l-4 ${
                    issue.severity === 'High' ? 'border-red-500 bg-red-50' :
                    issue.severity === 'Medium' ? 'border-orange-500 bg-orange-50' :
                    'border-yellow-500 bg-yellow-50'
                  } ${isDark ? 'bg-opacity-10' : ''}`}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className={`font-semibold ${isDark ? 'text-white' : 'text-slate-800'}`}>
                          {issue.issue}
                        </p>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {issue.mentions} mentions ({issue.trend})
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        issue.severity === 'High' ? 'bg-red-100 text-red-800' :
                        issue.severity === 'Medium' ? 'bg-orange-100 text-orange-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {issue.severity}
                      </span>
                    </div>
                    <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      💡 AI Suggestion: {issue.suggestion}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'sentiment' && (
            <div className="space-y-6">
              <div className={`p-6 rounded-xl ${
                isDark ? 'bg-slate-800 border border-amber-400/20' : 'bg-white border border-gray-200'
              }`}>
                <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                  Overall Sentiment Analysis
                </h3>
                <div className="text-center mb-6">
                  <div className={`text-4xl font-bold ${isDark ? 'text-amber-400' : 'text-blue-600'}`}>
                    {insights.sentimentAnalysis.overall}/5.0
                  </div>
                  <div className="flex justify-center text-amber-400 text-2xl">
                    {'★'.repeat(Math.floor(insights.sentimentAnalysis.overall))}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {insights.sentimentAnalysis.categories.map((cat, index) => (
                    <div key={index} className={`p-3 rounded-lg ${
                      isDark ? 'bg-slate-700/50' : 'bg-gray-50'
                    }`}>
                      <div className="flex justify-between items-center">
                        <span className={`font-medium ${isDark ? 'text-white' : 'text-slate-800'}`}>
                          {cat.category}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className={`font-bold ${isDark ? 'text-amber-400' : 'text-blue-600'}`}>
                            {cat.score}
                          </span>
                          <span className={`text-xs ${
                            cat.trend.startsWith('+') ? 'text-green-500' : 
                            cat.trend.startsWith('-') ? 'text-red-500' : 'text-gray-500'
                          }`}>
                            {cat.trend}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`p-6 rounded-xl ${
                isDark ? 'bg-slate-800 border border-amber-400/20' : 'bg-white border border-gray-200'
              }`}>
                <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                  Recent Guest Feedback Analysis
                </h3>
                <div className="space-y-4">
                  {insights.sentimentAnalysis.recentFeedback.map((feedback, index) => (
                    <div key={index} className={`p-4 rounded-lg ${
                      isDark ? 'bg-slate-700/50' : 'bg-gray-50'
                    }`}>
                      <div className="flex justify-between items-start mb-2">
                        <p className={`flex-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          "{feedback.text}"
                        </p>
                        <div className="flex items-center gap-2 ml-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            feedback.sentiment === 'Positive' ? 'bg-green-100 text-green-800' :
                            feedback.sentiment === 'Mixed' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {feedback.sentiment}
                          </span>
                          <span className={`font-bold ${isDark ? 'text-amber-400' : 'text-blue-600'}`}>
                            {feedback.score}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* AI Learning Section */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={`p-6 rounded-xl ${
            isDark ? 'bg-slate-800 border border-amber-400/20' : 'bg-white border border-gray-200'
          }`}>
            <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-800'}`}>
              🧠 New Patterns Discovered
            </h3>
            <div className="space-y-3">
              {insights.aiLearning.newPatterns.map((pattern, index) => (
                <div key={index} className={`p-3 rounded-lg ${
                  isDark ? 'bg-slate-700/50' : 'bg-gray-50'
                }`}>
                  <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    • {pattern}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className={`p-6 rounded-xl ${
            isDark ? 'bg-slate-800 border border-amber-400/20' : 'bg-white border border-gray-200'
          }`}>
            <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-800'}`}>
              🚀 AI Improvements This Week
            </h3>
            <div className="space-y-3">
              {insights.aiLearning.improvements.map((improvement, index) => (
                <div key={index} className={`p-3 rounded-lg ${
                  isDark ? 'bg-slate-700/50' : 'bg-gray-50'
                }`}>
                  <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    • {improvement}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className={`border-t py-12 px-4 ${
        isDark ? 'border-amber-400/10 bg-slate-950/80' : 'border-gray-200 bg-white'
      }`}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className={`text-center md:text-left ${
              isDark ? 'text-gray-500' : 'text-gray-600'
            }`}>
              &copy; 2025 AKINAVIC Hotel. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <button onClick={() => navigate('/privacy')} className={`transition-colors ${
                isDark ? 'text-gray-500 hover:text-amber-400' : 'text-gray-600 hover:text-blue-600'
              }`}>
                Privacy Policy
              </button>
              <button onClick={() => navigate('/terms')} className={`transition-colors ${
                isDark ? 'text-gray-500 hover:text-amber-400' : 'text-gray-600 hover:text-blue-600'
              }`}>
                Terms & Conditions
              </button>
              <span className="text-green-500 flex items-center gap-1">
                🔒 SSL Secured
              </span>
            </div>
          </div>
        </div>
      </footer>

      <LiveChat />
      </div>
    </>
  )
}

export default AIInsightsPage