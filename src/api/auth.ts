import { apiClient } from './client';
import { clearSession, saveSession } from '../auth/session';

interface LoginPayload {
  username: string;
  password: string;
  tenantId?: string;
  role?: string;
}

interface LoginResponse {
  accessToken: string;
  expiresAt: string;
  tenantId: string;
  userId: string;
  role: string;
  username: string;
}

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const response = await apiClient.post<LoginResponse>('/auth/login', payload);
  saveSession(response.data);
  return response.data;
}

export function logout(): void {
  clearSession();
}
