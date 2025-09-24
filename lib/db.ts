// Database operations using Vercel KV (Redis)

import { kv } from './kv'
import { User, Session, Clip, RecipeCard } from './types'
import { updateSessionStatus } from './models'

// User operations
export async function getUser(userId: string): Promise<User | null> {
  const user = await kv.get(`user:${userId}`)
  return user as User | null
}

export async function setUser(user: User): Promise<void> {
  await kv.set(`user:${user.userId}`, user)
}

export async function getUserByFarcasterId(farcasterId: string): Promise<User | null> {
  const userId = await kv.get(`farcaster_user:${farcasterId}`)
  if (!userId) return null
  return getUser(userId as string)
}

export async function createOrUpdateUser(farcasterId: string, displayName: string, profilePicUrl?: string): Promise<User> {
  let user = await getUserByFarcasterId(farcasterId)

  if (!user) {
    user = {
      userId: `user_${farcasterId}`,
      farcasterId,
      displayName,
      profilePicUrl,
      bookmarks: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    await setUser(user)
    await kv.set(`farcaster_user:${farcasterId}`, user.userId)
  } else {
    user.displayName = displayName
    if (profilePicUrl) user.profilePicUrl = profilePicUrl
    user.updatedAt = new Date()
    await setUser(user)
  }

  return user
}

// Session operations
export async function getSession(sessionId: string): Promise<Session | null> {
  const session = await kv.get(`session:${sessionId}`)
  if (!session) return null

  const updatedSession = updateSessionStatus(session as Session)
  if (updatedSession.status !== (session as Session).status) {
    await setSession(updatedSession)
  }

  return updatedSession
}

export async function setSession(session: Session): Promise<void> {
  await kv.set(`session:${session.sessionId}`, session)
  // Add to sessions index
  await kv.sadd('sessions', session.sessionId)
}

export async function getAllSessions(): Promise<Session[]> {
  const sessionIds = await kv.smembers('sessions')
  const sessions: Session[] = []

  for (const sessionId of sessionIds) {
    const session = await getSession(sessionId)
    if (session) sessions.push(session)
  }

  return sessions.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}

export async function getActiveSessions(): Promise<Session[]> {
  const sessions = await getAllSessions()
  return sessions.filter(session => session.status !== 'ended')
}

export async function getLiveSessions(): Promise<Session[]> {
  const sessions = await getAllSessions()
  return sessions.filter(session => session.status === 'live')
}

export async function getUpcomingSessions(): Promise<Session[]> {
  const sessions = await getAllSessions()
  return sessions.filter(session => session.status === 'upcoming')
}

export async function getPastSessions(): Promise<Session[]> {
  const sessions = await getAllSessions()
  return sessions.filter(session => session.status === 'ended')
}

export async function searchSessions(sessions: Session[], query: string): Promise<Session[]> {
  const lowercaseQuery = query.toLowerCase()
  return sessions.filter(session =>
    session.title.toLowerCase().includes(lowercaseQuery) ||
    session.description.toLowerCase().includes(lowercaseQuery) ||
    session.cuisineType.toLowerCase().includes(lowercaseQuery) ||
    session.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  )
}

export async function getSessionWithDetails(sessionId: string): Promise<{
  session: Session | null
  creator: User | null
  clips: Clip[]
  recipe: RecipeCard | null
  participantCount: number
}> {
  const session = await getSession(sessionId)
  if (!session) {
    return { session: null, creator: null, clips: [], recipe: null, participantCount: 0 }
  }

  const creator = await getUser(session.creatorId)
  const clips = await getSessionClips(sessionId)
  const recipe = await getSessionRecipe(sessionId)
  const participantCount = session.participants.length

  return { session, creator, clips, recipe, participantCount }
}

export async function joinSession(sessionId: string, userId: string): Promise<boolean> {
  const session = await getSession(sessionId)
  if (!session) return false

  if (!session.participants.includes(userId)) {
    session.participants.push(userId)
    session.updatedAt = new Date()
    await setSession(session)
  }

  return true
}

export async function leaveSession(sessionId: string, userId: string): Promise<boolean> {
  const session = await getSession(sessionId)
  if (!session) return false

  const index = session.participants.indexOf(userId)
  if (index > -1) {
    session.participants.splice(index, 1)
    session.updatedAt = new Date()
    await setSession(session)
  }

  return true
}

export async function toggleBookmark(userId: string, sessionId: string): Promise<boolean> {
  const user = await getUser(userId)
  if (!user) return false

  const index = user.bookmarks.indexOf(sessionId)
  if (index > -1) {
    user.bookmarks.splice(index, 1)
  } else {
    user.bookmarks.push(sessionId)
  }

  user.updatedAt = new Date()
  await setUser(user)

  return index === -1 // Return true if bookmarked, false if unbookmarked
}

// Clip operations
export async function getClip(clipId: string): Promise<Clip | null> {
  const clip = await kv.get(`clip:${clipId}`)
  return clip as Clip | null
}

export async function setClip(clip: Clip): Promise<void> {
  await kv.set(`clip:${clip.clipId}`, clip)
  // Add to session clips index
  await kv.sadd(`session_clips:${clip.sessionId}`, clip.clipId)
}

export async function getSessionClips(sessionId: string): Promise<Clip[]> {
  const clipIds = await kv.smembers(`session_clips:${sessionId}`)
  const clips: Clip[] = []

  for (const clipId of clipIds) {
    const clip = await getClip(clipId)
    if (clip) clips.push(clip)
  }

  return clips.sort((a, b) => b.creationTimestamp.getTime() - a.creationTimestamp.getTime())
}

// Recipe operations
export async function getRecipeCard(cardId: string): Promise<RecipeCard | null> {
  const recipe = await kv.get(`recipe:${cardId}`)
  return recipe as RecipeCard | null
}

export async function setRecipeCard(recipe: RecipeCard): Promise<void> {
  await kv.set(`recipe:${recipe.cardId}`, recipe)
  // Set session recipe
  await kv.set(`session_recipe:${recipe.sessionId}`, recipe.cardId)
}

export async function getSessionRecipe(sessionId: string): Promise<RecipeCard | null> {
  const cardId = await kv.get(`session_recipe:${sessionId}`)
  if (!cardId) return null
  return getRecipeCard(cardId as string)
}

