import React, { useState } from 'react'
import { motion } from 'framer-motion'

function SearchAndFilter({ onSearch, onFilter, filters }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const handleSearch = (value) => {
    setSearchTerm(value)
    onSearch(value)
  }

  const handleFilterChange = (filterType, value) => {
    onFilter(filterType, value)
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-800/50 backdrop-blur-md rounded-2xl p-6 border border-amber-400/20"
    >
      {/* Search Bar */}
      <div className="relative mb-4">
        <input
          type="text"
          placeholder="Search rooms by name, features, or amenities..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full px-4 py-3 pl-12 bg-slate-700/50 border border-amber-400/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors"
        />
        <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      {/* Filter Toggle */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors mb-4"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707v4.586l-4-2v-2.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
        {showFilters ? 'Hide Filters' : 'Show Filters'}
      </button>

      {/* Filters */}
      {showFilters && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Price Range</label>
            <select
              value={filters.priceRange}
              onChange={(e) => handleFilterChange('priceRange', e.target.value)}
              className="w-full px-3 py-2 bg-slate-700/50 border border-amber-400/30 rounded-lg text-white focus:outline-none focus:border-amber-400"
            >
              <option value="">All Prices</option>
              <option value="0-300">$0 - $300</option>
              <option value="300-500">$300 - $500</option>
              <option value="500-800">$500 - $800</option>
              <option value="800+">$800+</option>
            </select>
          </div>

          {/* Size Range */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Room Size</label>
            <select
              value={filters.sizeRange}
              onChange={(e) => handleFilterChange('sizeRange', e.target.value)}
              className="w-full px-3 py-2 bg-slate-700/50 border border-amber-400/30 rounded-lg text-white focus:outline-none focus:border-amber-400"
            >
              <option value="">All Sizes</option>
              <option value="0-300">Under 300 sq ft</option>
              <option value="300-500">300 - 500 sq ft</option>
              <option value="500-800">500 - 800 sq ft</option>
              <option value="800+">800+ sq ft</option>
            </select>
          </div>


        </motion.div>
      )}
    </motion.div>
  )
}

export default SearchAndFilter