'use client'

import { User } from '@/lib/types'
import { ChefHat, User as UserIcon } from 'lucide-react'
import Image from 'next/image'

interface ParticipantAvatarProps {
  user?: User
  size?: 'small' | 'large'
  showName?: boolean
  isCreator?: boolean
  className?: string
}

export function ParticipantAvatar({
  user,
  size = 'small',
  showName = false,
  isCreator = false,
  className = ''
}: ParticipantAvatarProps) {
  const sizeClasses = {
    small: 'w-8 h-8',
    large: 'w-12 h-12'
  }

  const iconSize = size === 'small' ? 'h-4 w-4' : 'h-6 w-6'

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className={`relative ${sizeClasses[size]} rounded-full overflow-hidden border-2 border-surface flex-shrink-0`}>
        {user?.profilePicUrl ? (
          <Image
            src={user.profilePicUrl}
            alt={user.displayName}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-primary/20 flex items-center justify-center">
            {isCreator ? (
              <ChefHat className={`${iconSize} text-primary`} />
            ) : (
              <UserIcon className={`${iconSize} text-muted`} />
            )}
          </div>
        )}

        {/* Creator badge */}
        {isCreator && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
            <ChefHat className="h-2 w-2 text-bg" />
          </div>
        )}
      </div>

      {showName && user && (
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-text truncate">
            {user.displayName}
          </p>
          {isCreator && (
            <p className="text-xs text-primary">Creator</p>
          )}
        </div>
      )}
    </div>
  )
}

// Group avatar component for multiple participants
interface ParticipantGroupProps {
  participants: User[]
  maxDisplay?: number
  size?: 'small' | 'large'
  creator?: User
}

export function ParticipantGroup({
  participants,
  maxDisplay = 5,
  size = 'small',
  creator
}: ParticipantGroupProps) {
  const displayParticipants = participants.slice(0, maxDisplay)
  const remainingCount = participants.length - maxDisplay

  return (
    <div className="flex items-center space-x-1">
      {/* Creator first */}
      {creator && (
        <ParticipantAvatar
          user={creator}
          size={size}
          isCreator={true}
        />
      )}

      {/* Other participants */}
      {displayParticipants
        .filter(p => p.userId !== creator?.userId)
        .map((participant) => (
          <ParticipantAvatar
            key={participant.userId}
            user={participant}
            size={size}
          />
        ))}

      {/* Remaining count */}
      {remainingCount > 0 && (
        <div className={`flex items-center justify-center bg-muted/50 border border-muted rounded-full text-xs font-medium text-muted ${size === 'small' ? 'w-8 h-8' : 'w-12 h-12'}`}>
          +{remainingCount}
        </div>
      )}
    </div>
  )
}

