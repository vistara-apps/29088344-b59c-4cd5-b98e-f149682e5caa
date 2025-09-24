# Culinary Clicks API Documentation

## Overview

Culinary Clicks is a Base MiniApp built with Next.js that enables live cooking sessions, interactive participation, and recipe sharing. This document outlines all API endpoints and their usage.

## Base URL

```
https://your-domain.com/api
```

## Authentication

All API endpoints that require authentication expect Farcaster user data to be passed in the request. The app uses Farcaster Frame authentication.

## Endpoints

### Frame Integration

#### `GET /api/frame`

Returns the main Farcaster Frame metadata for the Culinary Clicks app.

**Response:**
```json
{
  "fc:frame": "vNext",
  "fc:frame:image": "https://...",
  "fc:frame:button:1": "Create Session",
  "fc:frame:button:1:action": "post",
  "fc:frame:post_url": "https://..."
}
```

#### `POST /api/frame`

Handles Farcaster Frame interactions including session creation, clipping, and joining sessions.

**Request Body:**
```json
{
  "untrustedData": {
    "fid": 123,
    "buttonIndex": 1,
    "inputText": "create session Italian Pasta",
    "state": "{\"sessionId\": \"session_123\"}"
  }
}
```

**Supported Actions:**
- `create_session` - Create a new cooking session
- `clip_start` - Start recording a clip
- `clip_end` - Stop recording a clip
- `join_session` - Join a live session
- `download_recipe` - Purchase and download a recipe

#### `GET /api/frame/image`

Generates dynamic SVG images for Frame previews.

**Query Parameters:**
- `session` - Session ID for session preview
- `clipping` - Boolean for clipping state
- `error` - Error type for error states

### Sessions

#### `GET /api/sessions`

Retrieve cooking sessions with optional filtering.

**Query Parameters:**
- `filter` - Filter type: `active`, `live`, `upcoming`, `past`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "sessionId": "session_123",
      "creatorId": "user_456",
      "title": "Italian Pasta Making",
      "description": "Learn to make authentic Italian pasta",
      "startTime": "2024-01-15T14:00:00Z",
      "cuisineType": "Italian",
      "tags": ["pasta", "authentic"],
      "status": "upcoming",
      "participants": ["user_789"],
      "createdAt": "2024-01-10T10:00:00Z"
    }
  ]
}
```

#### `POST /api/sessions`

Create a new cooking session.

**Request Body:**
```json
{
  "title": "Italian Pasta Making",
  "description": "Learn to make authentic Italian pasta from scratch",
  "startTime": "2024-01-15T14:00:00Z",
  "cuisineType": "Italian",
  "tags": ["pasta", "authentic", "beginner"],
  "creatorFid": 123
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "sessionId": "session_123",
    "creatorId": "user_456",
    "title": "Italian Pasta Making",
    "status": "upcoming",
    "createdAt": "2024-01-10T10:00:00Z"
  }
}
```

#### `GET /api/sessions/[id]`

Get detailed information about a specific session including creator, clips, and recipe.

**Response:**
```json
{
  "success": true,
  "data": {
    "session": { /* session object */ },
    "creator": { /* user object */ },
    "clips": [ /* clip objects */ ],
    "recipe": { /* recipe object */ },
    "participantCount": 5
  }
}
```

#### `POST /api/sessions/[id]`

Perform actions on a session (join/leave).

**Request Body:**
```json
{
  "action": "join",
  "userFid": 123
}
```

### Clips

#### `GET /api/clips`

Get clips for a specific session.

**Query Parameters:**
- `sessionId` - Required session ID

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "clipId": "clip_123",
      "sessionId": "session_456",
      "creatorId": "user_789",
      "viewerId": "user_101",
      "startTime": 1640995200,
      "endTime": 1640995260,
      "creationTimestamp": "2024-01-15T14:05:00Z"
    }
  ]
}
```

#### `POST /api/clips`

Create a new clip.

**Request Body:**
```json
{
  "sessionId": "session_123",
  "creatorFid": 456,
  "viewerFid": 789,
  "startTime": 1640995200,
  "endTime": 1640995260
}
```

### Recipes

#### `GET /api/recipes`

Get recipe for a specific session.

**Query Parameters:**
- `sessionId` - Required session ID

**Response:**
```json
{
  "success": true,
  "data": {
    "cardId": "recipe_123",
    "sessionId": "session_456",
    "title": "Homemade Pasta",
    "ingredients": ["2 cups flour", "3 eggs", "1 tsp salt"],
    "instructions": ["Mix ingredients", "Knead dough", "Roll out pasta"],
    "tips": ["Rest dough for 30 minutes", "Use semolina flour"],
    "price": 50,
    "createdAt": "2024-01-15T15:00:00Z"
  }
}
```

#### `POST /api/recipes`

Create a new recipe card.

**Request Body:**
```json
{
  "sessionId": "session_123",
  "title": "Homemade Pasta",
  "ingredients": ["2 cups flour", "3 eggs", "1 tsp salt"],
  "instructions": ["Mix ingredients", "Knead dough", "Roll out pasta"],
  "tips": ["Rest dough for 30 minutes"],
  "price": 50
}
```

## Data Models

### User
```typescript
{
  userId: string
  farcasterId: string
  displayName: string
  profilePicUrl?: string
  bookmarks: string[] // Session IDs
  createdAt: Date
  updatedAt: Date
}
```

### Session
```typescript
{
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
```

### Clip
```typescript
{
  clipId: string
  sessionId: string
  creatorId: string
  viewerId: string
  startTime: number // Unix timestamp
  endTime: number // Unix timestamp
  videoUrl?: string
  thumbnailUrl?: string
  creationTimestamp: Date
}
```

### RecipeCard
```typescript
{
  cardId: string
  sessionId: string
  title: string
  ingredients: string[]
  instructions: string[]
  tips: string[]
  imageUrl?: string
  downloadUrl?: string
  price: number // Price in cents
  createdAt: Date
}
```

## Error Handling

All API endpoints return errors in the following format:

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": ["Additional error details"]
}
```

### Common Error Codes

- `VALIDATION_ERROR` - Input validation failed
- `NOT_FOUND` - Resource not found
- `UNAUTHORIZED` - Authentication required
- `FORBIDDEN` - Insufficient permissions
- `INTERNAL_ERROR` - Server error

## Rate Limiting

API endpoints are rate limited to prevent abuse. Limits vary by endpoint:
- Frame endpoints: 100 requests per minute
- Session endpoints: 50 requests per minute
- Clip/Recipe endpoints: 30 requests per minute

## Webhooks

The app supports webhooks for real-time notifications:
- New clip created
- Session status changes
- Recipe card ready

## Base Network Integration

Micro-transactions for recipe purchases use Base network:
- Contract Address: `0x...` (to be deployed)
- Token: USDC on Base
- Fee: 0.5% platform fee

## IPFS Integration

Recipe cards and media are stored on IPFS via Pinata:
- Automatic pinning on creation
- 1GB storage limit per user
- Content addressed by IPFS hash

## Monitoring

API performance is monitored with:
- Response times
- Error rates
- Usage analytics
- Farcaster Frame engagement metrics

