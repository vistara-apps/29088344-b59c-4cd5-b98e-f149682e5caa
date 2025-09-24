'use client'

import { useState, useEffect } from 'react'
import { Session } from '@/lib/types'
import { getActiveSessions, getLiveSessions, getUpcomingSessions, getPastSessions, searchSessions } from '@/lib/db'
import { StreamCard } from './StreamCard'
import { Search, Filter, ChefHat, Clock, Users } from 'lucide-react'

export function DiscoveryFeed() {
  const [sessions, setSessions] = useState<Session[]>([])
  const [filteredSessions, setFilteredSessions] = useState<Session[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'live' | 'upcoming' | 'past'>('all')
  const [selectedCuisine, setSelectedCuisine] = useState<string>('')

  useEffect(() => {
    loadSessions()
  }, [])

  useEffect(() => {
    filterSessions()
  }, [sessions, searchQuery, selectedFilter, selectedCuisine])

  const loadSessions = async () => {
    try {
      const activeSessions = await getActiveSessions()
      setSessions(activeSessions)
    } catch (error) {
      console.error('Failed to load sessions:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterSessions = async () => {
    let filtered = sessions

    // Apply search
    if (searchQuery) {
      filtered = await searchSessions(filtered, searchQuery)
    }

    // Apply status filter
    switch (selectedFilter) {
      case 'live':
        filtered = filtered.filter(s => s.status === 'live')
        break
      case 'upcoming':
        filtered = filtered.filter(s => s.status === 'upcoming')
        break
      case 'past':
        filtered = filtered.filter(s => s.status === 'ended')
        break
      default:
        // Keep all
        break
    }

    // Apply cuisine filter
    if (selectedCuisine) {
      filtered = filtered.filter(s => s.cuisineType === selectedCuisine)
    }

    setFilteredSessions(filtered)
  }

  const getUniqueCuisines = () => {
    const cuisines = sessions.map(s => s.cuisineType)
    return Array.from(new Set(cuisines)).sort()
  }

  const getFilterStats = () => {
    return {
      all: sessions.length,
      live: sessions.filter(s => s.status === 'live').length,
      upcoming: sessions.filter(s => s.status === 'upcoming').length,
      past: sessions.filter(s => s.status === 'ended').length,
    }
  }

  const stats = getFilterStats()
  const cuisines = getUniqueCuisines()

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="h-4 bg-muted/20 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-muted/20 rounded w-1/2 mb-4"></div>
            <div className="h-20 bg-muted/20 rounded"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Search and filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted" />
            <input
              type="text"
              placeholder="Search cooking sessions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>

          {/* Cuisine filter */}
          <select
            value={selectedCuisine}
            onChange={(e) => setSelectedCuisine(e.target.value)}
            className="input md:w-48"
          >
            <option value="">All Cuisines</option>
            {cuisines.map(cuisine => (
              <option key={cuisine} value={cuisine}>{cuisine}</option>
            ))}
          </select>
        </div>

        {/* Status filters */}
        <div className="flex flex-wrap gap-2 mt-4">
          {[
            { key: 'all', label: 'All Sessions', icon: ChefHat, count: stats.all },
            { key: 'live', label: 'Live Now', icon: Users, count: stats.live },
            { key: 'upcoming', label: 'Upcoming', icon: Clock, count: stats.upcoming },
            { key: 'past', label: 'Past Sessions', icon: Filter, count: stats.past },
          ].map(({ key, label, icon: Icon, count }) => (
            <button
              key={key}
              onClick={() => setSelectedFilter(key as any)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedFilter === key
                  ? 'bg-primary text-bg'
                  : 'bg-surface hover:bg-muted/20 text-text border border-muted'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
              <span className="bg-muted/50 px-2 py-0.5 rounded-full text-xs">
                {count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filteredSessions.length === 0 ? (
        <div className="text-center py-12">
          <ChefHat className="h-16 w-16 text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">No sessions found</h3>
          <p className="text-muted">
            {searchQuery || selectedCuisine || selectedFilter !== 'all'
              ? 'Try adjusting your search or filters'
              : 'Be the first to create a cooking session!'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSessions.map((session) => (
            <StreamCard
              key={session.sessionId}
              session={session}
              participantCount={session.participants.length}
            />
          ))}
        </div>
      )}

      {/* Load more button (for pagination in the future) */}
      {filteredSessions.length > 0 && filteredSessions.length >= 12 && (
        <div className="text-center">
          <button className="btn-secondary">
            Load More Sessions
          </button>
        </div>
      )}
    </div>
  )
}
