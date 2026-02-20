import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const AIImageSearch = ({ rooms, onFilteredRooms }) => {
  const { isDark } = useTheme()
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  // AI keyword mapping for room features
  const featureKeywords = {
    oceanview: ['ocean', 'sea', 'beach', 'water', 'view', 'balcony'],
    cityview: ['city', 'urban', 'skyline', 'downtown', 'lights'],
    luxury: ['luxury', 'premium', 'deluxe', 'suite', 'executive'],
    modern: ['modern', 'contemporary', 'sleek', 'minimalist'],
    spacious: ['spacious', 'large', 'big', 'room', 'space'],
    romantic: ['romantic', 'couple', 'honeymoon', 'intimate'],
    business: ['business', 'work', 'desk', 'meeting', 'corporate'],
    family: ['family', 'kids', 'children', 'multiple', 'beds'],
    pool: ['pool', 'swimming', 'water'],
    spa: ['spa', 'wellness', 'relaxation', 'massage'],
    wifi: ['wifi', 'internet', 'connection', 'online'],
    tv: ['tv', 'television', 'entertainment', 'streaming'],
    kitchen: ['kitchen', 'cooking', 'kitchenette', 'fridge'],
    bathroom: ['bathroom', 'shower', 'bath', 'jacuzzi', 'tub']
  }

  const analyzeQuery = (query) => {
    const words = query.toLowerCase().split(/\s+/)
    const matchedFeatures = []

    Object.entries(featureKeywords).forEach(([feature, keywords]) => {
      if (keywords.some(keyword => words.some(word => word.includes(keyword) || keyword.includes(word)))) {
        matchedFeatures.push(feature)
      }
    })

    return matchedFeatures
  }

  const filterRoomsByAI = (query, rooms) => {
    if (!query.trim()) return rooms

    const features = analyzeQuery(query)
    const words = query.toLowerCase().split(/\s+/)

    return rooms.filter(room => {
      // Check room name and description
      const textMatch = room.name.toLowerCase().includes(query.toLowerCase()) ||
                       room.description.toLowerCase().includes(query.toLowerCase()) ||
                       room.category.toLowerCase().includes(query.toLowerCase())

      // Check features array
      const featureMatch = room.features.some(feature => 
        words.some(word => feature.toLowerCase().includes(word))
      )

      // Check AI-detected features
      const aiMatch = features.some(feature => {
        switch(feature) {
          case 'oceanview':
            return room.features.some(f => f.toLowerCase().includes('ocean') || f.toLowerCase().includes('sea') || f.toLowerCase().includes('view'))
          case 'cityview':
            return room.features.some(f => f.toLowerCase().includes('city') || f.toLowerCase().includes('view'))
          case 'luxury':
            return room.category.toLowerCase().includes('deluxe') || room.category.toLowerCase().includes('suite') || room.name.toLowerCase().includes('luxury')
          case 'spacious':
            return parseInt(room.size) > 400 || room.features.some(f => f.toLowerCase().includes('spacious'))
          case 'modern':
            return room.features.some(f => f.toLowerCase().includes('modern') || f.toLowerCase().includes('contemporary'))
          case 'romantic':
            return room.features.some(f => f.toLowerCase().includes('romantic') || f.toLowerCase().includes('honeymoon'))
          case 'business':
            return room.features.some(f => f.toLowerCase().includes('desk') || f.toLowerCase().includes('business'))
          case 'family':
            return room.bedType.toLowerCase().includes('multiple') || room.features.some(f => f.toLowerCase().includes('family'))
          default:
            return room.features.some(f => f.toLowerCase().includes(feature))
        }
      })

      return textMatch || featureMatch || aiMatch
    })
  }

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      onFilteredRooms(rooms)
      return
    }

    setIsSearching(true)
    
    // Simulate AI processing delay
    setTimeout(() => {
      const filtered = filterRoomsByAI(searchQuery, rooms)
      onFilteredRooms(filtered)
      setIsSearching(false)
    }, 800)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const clearSearch = () => {
    setSearchQuery('')
    onFilteredRooms(rooms)
  }

  return (
    <div className={`p-6 rounded-xl border transition-all duration-300 ${
      isDark 
        ? 'bg-slate-800/50 border-amber-400/20' 
        : 'bg-white/80 border-blue-200/50'
    }`}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
          <span className="text-white text-sm font-bold">AI</span>
        </div>
        <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>
          AI Image Search
        </h3>
      </div>

      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Describe your ideal room... (e.g., 'ocean view with balcony', 'spacious luxury suite')"
          className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 ${
            isDark
              ? 'bg-slate-700/50 border-amber-400/30 text-white placeholder-gray-400 focus:border-amber-400'
              : 'bg-white border-blue-200 text-slate-800 placeholder-gray-500 focus:border-blue-400'
          } focus:outline-none focus:ring-2 focus:ring-opacity-50 ${
            isDark ? 'focus:ring-amber-400' : 'focus:ring-blue-400'
          }`}
        />
        
        {searchQuery && (
          <button
            onClick={clearSearch}
            className={`absolute right-12 top-1/2 transform -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
              isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-slate-800'
            }`}
          >
            ×
          </button>
        )}
      </div>

      <div className="flex gap-2 mt-4">
        <button
          onClick={handleSearch}
          disabled={isSearching}
          className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
            isDark
              ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 hover:shadow-lg hover:shadow-amber-500/30'
              : 'bg-gradient-to-r from-blue-500 to-violet-500 text-white hover:shadow-lg hover:shadow-blue-500/30'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isSearching ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              Analyzing...
            </div>
          ) : (
            '🔍 Search'
          )}
        </button>

        <div className="flex flex-wrap gap-2">
          {['ocean view', 'luxury suite', 'spacious room', 'modern design'].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => {
                setSearchQuery(suggestion)
                setTimeout(() => handleSearch(), 100)
              }}
              className={`px-3 py-1 text-sm rounded-full border transition-all duration-300 ${
                isDark
                  ? 'border-amber-400/30 text-amber-300 hover:bg-amber-400/10'
                  : 'border-blue-300/50 text-blue-600 hover:bg-blue-50'
              }`}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {searchQuery && (
        <div className={`mt-4 p-3 rounded-lg ${
          isDark ? 'bg-amber-400/10 border border-amber-400/20' : 'bg-blue-50 border border-blue-200'
        }`}>
          <p className={`text-sm ${isDark ? 'text-amber-300' : 'text-blue-700'}`}>
            🤖 AI is analyzing: "{searchQuery}" and matching rooms based on visual features and descriptions
          </p>
        </div>
      )}
    </div>
  )
}

export default AIImageSearch