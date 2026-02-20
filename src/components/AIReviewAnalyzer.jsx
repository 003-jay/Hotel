import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

function AIReviewAnalyzer({ isAdmin = false, showSummaryOnly = false }) {
  const [reviews, setReviews] = useState([])
  const [analysis, setAnalysis] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [newReview, setNewReview] = useState('')

  // Sample reviews for demo
  const sampleReviews = [
    "Amazing hotel! The pool area is absolutely stunning and the staff was incredibly helpful. Room was spotless and the view was breathtaking.",
    "Loved our stay! The cleanliness standards are exceptional. Pool facilities are world-class. Service was outstanding throughout our visit.",
    "Perfect honeymoon destination. The pool is like paradise and the rooms are immaculate. Staff went above and beyond to make our stay special.",
    "Business trip was made comfortable by the excellent facilities. Pool area is great for relaxation after meetings. Very clean and professional.",
    "Family vacation was fantastic! Kids loved the pool and we appreciated how clean everything was. Staff was very accommodating with children."
  ]

  useEffect(() => {
    const savedReviews = localStorage.getItem('hotelReviews')
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews))
    } else {
      setReviews(sampleReviews)
      localStorage.setItem('hotelReviews', JSON.stringify(sampleReviews))
    }
  }, [])

  useEffect(() => {
    if (reviews.length > 0) {
      analyzeReviews()
    }
  }, [reviews])

  const analyzeReviews = () => {
    setIsAnalyzing(true)
    
    setTimeout(() => {
      const keywords = {
        pool: ['pool', 'swimming', 'water', 'poolside'],
        cleanliness: ['clean', 'spotless', 'immaculate', 'tidy', 'pristine'],
        staff: ['staff', 'service', 'helpful', 'friendly', 'professional'],
        room: ['room', 'accommodation', 'suite', 'bedroom'],
        location: ['location', 'view', 'area', 'nearby'],
        food: ['food', 'restaurant', 'dining', 'breakfast', 'meal']
      }

      const sentiment = {
        positive: ['amazing', 'excellent', 'outstanding', 'fantastic', 'perfect', 'loved', 'great', 'wonderful'],
        negative: ['terrible', 'awful', 'bad', 'poor', 'disappointing', 'horrible']
      }

      const categoryScores = {}
      const insights = []
      
      // Analyze each category
      Object.keys(keywords).forEach(category => {
        let mentions = 0
        let positiveCount = 0
        
        reviews.forEach(review => {
          const reviewLower = review.toLowerCase()
          const hasCategoryMention = keywords[category].some(keyword => 
            reviewLower.includes(keyword)
          )
          
          if (hasCategoryMention) {
            mentions++
            const hasPositive = sentiment.positive.some(word => 
              reviewLower.includes(word)
            )
            if (hasPositive) positiveCount++
          }
        })
        
        if (mentions > 0) {
          const score = Math.round((positiveCount / mentions) * 100)
          categoryScores[category] = { mentions, score }
          
          if (mentions >= 2) {
            if (score >= 80) {
              insights.push(`${category.charAt(0).toUpperCase() + category.slice(1)} is highly rated (${score}% positive)`)
            } else if (score >= 60) {
              insights.push(`${category.charAt(0).toUpperCase() + category.slice(1)} receives good feedback (${score}% positive)`)
            } else {
              insights.push(`${category.charAt(0).toUpperCase() + category.slice(1)} needs improvement (${score}% positive)`)
            }
          }
        }
      })

      // Generate top insights
      const topInsights = insights.slice(0, 3)
      if (categoryScores.pool && categoryScores.pool.mentions >= 3) {
        topInsights.unshift("Most guests love the pool facilities")
      }
      if (categoryScores.cleanliness && categoryScores.cleanliness.score >= 85) {
        topInsights.unshift("Cleanliness is consistently praised")
      }

      setAnalysis({
        totalReviews: reviews.length,
        overallSentiment: 'Positive',
        topInsights: topInsights.slice(0, 4),
        categoryScores,
        lastUpdated: new Date().toLocaleString()
      })
      
      setIsAnalyzing(false)
    }, 1500)
  }

  const addReview = () => {
    if (!newReview.trim()) return
    
    const updatedReviews = [...reviews, newReview]
    setReviews(updatedReviews)
    localStorage.setItem('hotelReviews', JSON.stringify(updatedReviews))
    setNewReview('')
  }

  if (showSummaryOnly && analysis) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 p-6 rounded-xl border border-amber-200 dark:border-amber-700"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">🤖</span>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">AI Review Insights</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Based on {analysis.totalReviews} guest reviews</p>
          </div>
        </div>
        
        <div className="space-y-2">
          {analysis.topInsights.map((insight, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span className="text-gray-700 dark:text-gray-300">{insight}</span>
            </div>
          ))}
        </div>
      </motion.div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">AI Review Analyzer</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">🤖 AI Powered</span>
          {isAnalyzing && (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm text-amber-600">Analyzing...</span>
            </div>
          )}
        </div>
      </div>

      {isAdmin && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">Add New Review</h3>
          <div className="flex gap-3">
            <textarea
              value={newReview}
              onChange={(e) => setNewReview(e.target.value)}
              placeholder="Paste guest review here..."
              className="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              rows="3"
            />
            <button
              onClick={addReview}
              className="px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors"
            >
              Add Review
            </button>
          </div>
        </div>
      )}

      {analysis && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">AI Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Total Reviews:</span>
                <span className="font-semibold text-gray-900 dark:text-white">{analysis.totalReviews}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Overall Sentiment:</span>
                <span className="font-semibold text-green-600">{analysis.overallSentiment}</span>
              </div>
              <div className="pt-3 border-t border-gray-200 dark:border-gray-600">
                <h4 className="font-medium mb-2 text-gray-900 dark:text-white">Key Insights:</h4>
                <div className="space-y-2">
                  {analysis.topInsights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">✓</span>
                      <span className="text-sm text-gray-700 dark:text-gray-300">{insight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">Category Scores</h3>
            <div className="space-y-3">
              {Object.entries(analysis.categoryScores).map(([category, data]) => (
                <div key={category}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                      {category}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {data.score}% ({data.mentions} mentions)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        data.score >= 80 ? 'bg-green-500' :
                        data.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${data.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {isAdmin && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">Recent Reviews ({reviews.length})</h3>
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {reviews.slice(-5).reverse().map((review, index) => (
              <div key={index} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-700 dark:text-gray-300">{review}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AIReviewAnalyzer