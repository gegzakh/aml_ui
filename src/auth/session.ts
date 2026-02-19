export interface Session {
  accessToken: string;
  username: string;
  role: string;
  tenantId: string;
  userId: string;
  expiresAt: string;
}

const SESSION_KEY = 'amlops.session';

export function getSession(): Session | null {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;

  try {
    const session = JSON.parse(raw) as Session;
    if (!session.accessToken) return null;
    return session;
  } catch {
    return null;
  }
}

export function saveSession(session: Session): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

export function isAuthenticated(): boolean {
  const session = getSession();
  if (!session) return false;
  return new Date(session.expiresAt).getTime() > Date.now();
}
