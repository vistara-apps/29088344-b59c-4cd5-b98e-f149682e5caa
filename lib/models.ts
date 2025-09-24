import { User, Session, Clip, RecipeCard } from './types'

// Utility functions for data validation and transformation

export function createUser(farcasterId: string, displayName: string, profilePicUrl?: string): User {
  const now = new Date()
  return {
    userId: `user_${farcasterId}`,
    farcasterId,
    displayName,
    profilePicUrl,
    bookmarks: [],
    createdAt: now,
    updatedAt: now,
  }
}

export function createSession(
  creatorId: string,
  title: string,
  description: string,
  startTime: Date,
  cuisineType: string,
  tags: string[] = []
): Session {
  const now = new Date()
  return {
    sessionId: `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    creatorId,
    title,
    description,
    startTime,
    cuisineType,
    tags,
    status: 'upcoming',
    participants: [],
    clips: [],
    createdAt: now,
    updatedAt: now,
  }
}

export function createClip(
  sessionId: string,
  creatorId: string,
  viewerId: string,
  startTime: number,
  endTime: number
): Clip {
  return {
    clipId: `clip_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    sessionId,
    creatorId,
    viewerId,
    startTime,
    endTime,
    creationTimestamp: new Date(),
  }
}

export function createRecipeCard(
  sessionId: string,
  title: string,
  ingredients: string[],
  instructions: string[],
  tips: string[] = [],
  price: number = 50 // Default $0.50
): RecipeCard {
  return {
    cardId: `recipe_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    sessionId,
    title,
    ingredients,
    instructions,
    tips,
    price,
    createdAt: new Date(),
  }
}

// Validation functions
export function validateSessionData(data: Partial<Session>): string[] {
  const errors: string[] = []

  if (!data.title?.trim()) errors.push('Title is required')
  if (!data.description?.trim()) errors.push('Description is required')
  if (!data.cuisineType?.trim()) errors.push('Cuisine type is required')
  if (!data.startTime) errors.push('Start time is required')
  if (data.startTime && data.startTime <= new Date()) {
    errors.push('Start time must be in the future')
  }

  return errors
}

export function validateRecipeData(data: Partial<RecipeCard>): string[] {
  const errors: string[] = []

  if (!data.title?.trim()) errors.push('Recipe title is required')
  if (!data.ingredients?.length) errors.push('At least one ingredient is required')
  if (!data.instructions?.length) errors.push('At least one instruction is required')
  if (data.price !== undefined && data.price < 0) errors.push('Price cannot be negative')

  return errors
}

// Status helpers
export function getSessionStatus(session: Session): 'upcoming' | 'live' | 'ended' {
  const now = new Date()

  if (session.endTime && now > session.endTime) {
    return 'ended'
  }

  if (now >= session.startTime && (!session.endTime || now <= session.endTime)) {
    return 'live'
  }

  return 'upcoming'
}

export function updateSessionStatus(session: Session): Session {
  return {
    ...session,
    status: getSessionStatus(session),
    updatedAt: new Date(),
  }
}

// Search and filter helpers
export function searchSessions(sessions: Session[], query: string): Session[] {
  const lowercaseQuery = query.toLowerCase()
  return sessions.filter(session =>
    session.title.toLowerCase().includes(lowercaseQuery) ||
    session.description.toLowerCase().includes(lowercaseQuery) ||
    session.cuisineType.toLowerCase().includes(lowercaseQuery) ||
    session.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  )
}

export function filterSessionsByCuisine(sessions: Session[], cuisineType: string): Session[] {
  return sessions.filter(session => session.cuisineType === cuisineType)
}

export function filterSessionsByStatus(sessions: Session[], status: 'upcoming' | 'live' | 'ended'): Session[] {
  return sessions.filter(session => session.status === status)
}

