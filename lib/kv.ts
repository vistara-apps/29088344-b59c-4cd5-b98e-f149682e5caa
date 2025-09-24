// Vercel KV client wrapper

import { createClient } from '@vercel/kv'

if (!process.env.KV_URL) {
  throw new Error('KV_URL environment variable is required')
}

export const kv = createClient({
  url: process.env.KV_URL,
  token: process.env.KV_REST_API_TOKEN || '',
})

// Helper functions for common KV operations
export async function getWithDefault<T>(key: string, defaultValue: T): Promise<T> {
  const value = await kv.get(key)
  return value !== null ? (value as T) : defaultValue
}

export async function setWithExpiry(key: string, value: any, expirySeconds: number): Promise<void> {
  await kv.setex(key, expirySeconds, value)
}

export async function incrementCounter(key: string): Promise<number> {
  return await kv.incr(key)
}

export async function addToSet(key: string, ...members: string[]): Promise<number> {
  return await kv.sadd(key, ...members)
}

export async function removeFromSet(key: string, ...members: string[]): Promise<number> {
  return await kv.srem(key, ...members)
}

export async function isMemberOfSet(key: string, member: string): Promise<boolean> {
  return await kv.sismember(key, member) === 1
}

export async function getSetMembers(key: string): Promise<string[]> {
  return await kv.smembers(key)
}

export async function getSetSize(key: string): Promise<number> {
  return await kv.scard(key)
}

// Cache helpers
export async function cacheGet<T>(key: string): Promise<T | null> {
  const cached = await kv.get(`cache:${key}`)
  return cached as T | null
}

export async function cacheSet(key: string, value: any, ttlSeconds: number = 300): Promise<void> {
  await kv.setex(`cache:${key}`, ttlSeconds, value)
}

export async function cacheDelete(key: string): Promise<void> {
  await kv.del(`cache:${key}`)
}

// Session helpers
export async function setSessionData(sessionId: string, data: any, ttlSeconds: number = 3600): Promise<void> {
  await kv.setex(`session:${sessionId}`, ttlSeconds, data)
}

export async function getSessionData(sessionId: string): Promise<any> {
  return await kv.get(`session:${sessionId}`)
}

export async function deleteSessionData(sessionId: string): Promise<void> {
  await kv.del(`session:${sessionId}`)
}
