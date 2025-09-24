export interface User {
  userId: string;
  farcasterId: string;
  displayName: string;
  profilePicUrl: string;
  bookmarks: string[];
}

export interface Session {
  sessionId: string;
  creatorId: string;
  title: string;
  description: string;
  startTime: Date;
  endTime?: Date;
  liveStreamUrl?: string;
  recipeCardUrl?: string;
  cuisineType: string;
  tags: string[];
}

export interface Clip {
  clipId: string;
  sessionId: string;
  creatorId: string;
  viewerId: string;
  startTime: Date;
  endTime: Date;
  videoUrl: string;
  creationTimestamp: Date;
}

export interface RecipeCard {
  cardId: string;
  sessionId: string;
  title: string;
  ingredients: string[];
  instructions: string[];
  tips: string[];
  imageUrl: string;
  downloadUrl: string;
}

export interface FrameAction {
  action: 'create_session' | 'clip_start' | 'clip_end' | 'download_recipe' | 'view_session_details' | 'send_reaction';
  data?: any;
}

