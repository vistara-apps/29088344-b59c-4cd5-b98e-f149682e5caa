import { kv } from '@vercel/kv';
import { Session, User } from '@/types';

const SESSIONS_KEY = 'culinary_clicks:sessions';
const USERS_KEY = 'culinary_clicks:users';

// Session operations
export async function createSession(session: Omit<Session, 'sessionId'>): Promise<Session> {
  const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const newSession: Session = {
    ...session,
    sessionId,
  };

  await kv.hset(`${SESSIONS_KEY}:${sessionId}`, newSession);
  await kv.sadd(SESSIONS_KEY, sessionId);

  return newSession;
}

export async function getSession(sessionId: string): Promise<Session | null> {
  const session = await kv.hgetall(`${SESSIONS_KEY}:${sessionId}`);
  if (!session || Object.keys(session).length === 0) {
    return null;
  }

  // Convert date strings back to Date objects
  return {
    ...session,
    startTime: new Date(session.startTime),
    endTime: session.endTime ? new Date(session.endTime) : undefined,
  } as Session;
}

export async function getAllSessions(): Promise<Session[]> {
  const sessionIds = await kv.smembers(SESSIONS_KEY);
  const sessions: Session[] = [];

  for (const sessionId of sessionIds) {
    const session = await getSession(sessionId);
    if (session) {
      sessions.push(session);
    }
  }

  return sessions.sort((a, b) => b.startTime.getTime() - a.startTime.getTime());
}

export async function getLiveSessions(): Promise<Session[]> {
  const allSessions = await getAllSessions();
  const now = new Date();

  return allSessions.filter(session => {
    const sessionTime = new Date(session.startTime);
    const timeDiff = Math.abs(now.getTime() - sessionTime.getTime());
    return timeDiff < 60 * 60 * 1000 && !session.endTime; // Within 1 hour and not ended
  });
}

export async function getUpcomingSessions(): Promise<Session[]> {
  const allSessions = await getAllSessions();
  const now = new Date();

  return allSessions.filter(session => {
    const sessionTime = new Date(session.startTime);
    return sessionTime > now && sessionTime.getTime() - now.getTime() > 60 * 60 * 1000; // More than 1 hour away
  });
}

export async function updateSession(sessionId: string, updates: Partial<Session>): Promise<Session | null> {
  const existingSession = await getSession(sessionId);
  if (!existingSession) {
    return null;
  }

  const updatedSession = { ...existingSession, ...updates };
  await kv.hset(`${SESSIONS_KEY}:${sessionId}`, updatedSession);

  return updatedSession;
}

export async function endSession(sessionId: string): Promise<boolean> {
  const session = await getSession(sessionId);
  if (!session) {
    return false;
  }

  await updateSession(sessionId, { endTime: new Date() });
  return true;
}

// User operations
export async function createUser(user: Omit<User, 'userId'>): Promise<User> {
  const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const newUser: User = {
    ...user,
    userId,
  };

  await kv.hset(`${USERS_KEY}:${userId}`, newUser);
  await kv.sadd(USERS_KEY, userId);

  return newUser;
}

export async function getUser(userId: string): Promise<User | null> {
  const user = await kv.hgetall(`${USERS_KEY}:${userId}`);
  if (!user || Object.keys(user).length === 0) {
    return null;
  }

  return user as User;
}

export async function getUserByFarcasterId(farcasterId: string): Promise<User | null> {
  const userIds = await kv.smembers(USERS_KEY);

  for (const userId of userIds) {
    const user = await getUser(userId);
    if (user && user.farcasterId === farcasterId) {
      return user;
    }
  }

  return null;
}

export async function updateUser(userId: string, updates: Partial<User>): Promise<User | null> {
  const existingUser = await getUser(userId);
  if (!existingUser) {
    return null;
  }

  const updatedUser = { ...existingUser, ...updates };
  await kv.hset(`${USERS_KEY}:${userId}`, updatedUser);

  return updatedUser;
}

