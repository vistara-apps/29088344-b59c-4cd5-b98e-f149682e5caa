'use client'

import { Session, User } from '@/lib/types'
import { formatDistanceToNow } from 'date-fns'
import { Users, Clock, ChefHat, Heart, MapPin } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

interface StreamCardProps {
  session: Session
  creator?: User
  participantCount?: number
  isBookmarked?: boolean
  onBookmark?: (sessionId: string) => void
  showActions?: boolean
}

export function StreamCard({
  session,
  creator,
  participantCount = 0,
  isBookmarked = false,
  onBookmark,
  showActions = true
}: StreamCardProps) {
  const [bookmarked, setBookmarked] = useState(isBookmarked)

  const handleBookmark = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (onBookmark) {
      await onBookmark(session.sessionId)
      setBookmarked(!bookmarked)
    }
  }

  const getStatusColor = () => {
    switch (session.status) {
      case 'live': return 'bg-green-500'
      case 'upcoming': return 'bg-yellow-500'
      case 'ended': return 'bg-gray-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusText = () => {
    switch (session.status) {
      case 'live': return 'LIVE'
      case 'upcoming': return 'UPCOMING'
      case 'ended': return 'ENDED'
      default: return 'UNKNOWN'
    }
  }

  return (
    <Link href={`/session/${session.sessionId}`} className="block">
      <div className="card group hover:shadow-card transition-all duration-300 hover:scale-[1.02]">
        {/* Status indicator */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${getStatusColor()}`}></div>
            <span className="text-sm font-medium text-muted uppercase tracking-wide">
              {getStatusText()}
            </span>
          </div>
          {showActions && (
            <button
              onClick={handleBookmark}
              className={`p-2 rounded-full transition-colors ${
                bookmarked
                  ? 'text-red-500 hover:bg-red-500/10'
                  : 'text-muted hover:text-red-500 hover:bg-red-500/10'
              }`}
            >
              <Heart className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>

        {/* Title and description */}
        <h3 className="text-xl font-bold text-text mb-2 group-hover:text-primary transition-colors">
          {session.title}
        </h3>
        <p className="text-muted text-sm mb-4 line-clamp-2">
          {session.description}
        </p>

        {/* Cuisine and tags */}
        <div className="flex items-center space-x-2 mb-4">
          <MapPin className="h-4 w-4 text-muted" />
          <span className="text-sm font-medium text-primary">{session.cuisineType}</span>
          {session.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {session.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-muted/20 text-xs rounded-full text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Creator info */}
        {creator && (
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
              <ChefHat className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-text">{creator.displayName}</p>
              <p className="text-xs text-muted">Creator</p>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-muted">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{participantCount}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>
                {session.status === 'live'
                  ? 'Started ' + formatDistanceToNow(session.startTime, { addSuffix: true })
                  : session.status === 'upcoming'
                  ? 'Starts ' + formatDistanceToNow(session.startTime, { addSuffix: true })
                  : 'Ended ' + formatDistanceToNow(session.endTime || session.startTime, { addSuffix: true })
                }
              </span>
            </div>
          </div>

          {session.status === 'ended' && (
            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
              Recipe Available
            </span>
          )}
        </div>

        {/* Action buttons for live sessions */}
        {session.status === 'live' && showActions && (
          <div className="mt-4 flex space-x-2">
            <button className="btn-secondary flex-1 text-sm">
              Join Session
            </button>
            <button className="btn-primary flex-1 text-sm">
              Start Clipping
            </button>
          </div>
        )}
      </div>
    </Link>
  )
}

