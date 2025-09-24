// Core data models for Culinary Clicks

export interface User {
  userId: string
  farcasterId: string
  displayName: string
  profilePicUrl?: string
  bookmarks: string[] // Session IDs
  createdAt: Date
  updatedAt: Date
}

export interface Session {
  sessionId: string
  creatorId: string
  title: string
  description: string
  startTime: Date
  endTime?: Date
  liveStreamUrl?: string
  recipeCardUrl?: string
  cuisineType: string
  tags: string[]
  status: 'upcoming' | 'live' | 'ended'
  participants: string[] // User IDs
  clips: string[] // Clip IDs
  createdAt: Date
  updatedAt: Date
}

export interface Clip {
  clipId: string
  sessionId: string
  creatorId: string
  viewerId: string
  startTime: number // Timestamp in seconds
  endTime: number // Timestamp in seconds
  videoUrl?: string
  thumbnailUrl?: string
  creationTimestamp: Date
}

export interface RecipeCard {
  cardId: string
  sessionId: string
  title: string
  ingredients: string[]
  instructions: string[]
  tips: string[]
  imageUrl?: string
  downloadUrl?: string
  price: number // In USD cents for micro-transactions
  createdAt: Date
}

// Frame action types
export type FrameAction =
  | 'create_session'
  | 'clip_start'
  | 'clip_end'
  | 'download_recipe'
  | 'view_session_details'
  | 'send_reaction'
  | 'join_session'
  | 'bookmark_session'

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Frame context from Farcaster
export interface FrameContext {
  user: {
    fid: number
    username?: string
    displayName?: string
    pfpUrl?: string
  }
  cast: {
    hash: string
    text: string
  }
  message: {
    timestamp: number
    network: number
  }
}

// Notification types
export interface Notification {
  id: string
  userId: string
  type: 'new_clip' | 'session_starting' | 'recipe_ready'
  title: string
  message: string
  data?: any
  read: boolean
  createdAt: Date
}

