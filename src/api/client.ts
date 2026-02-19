import axios from 'axios';
import { getSession } from '../auth/session';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5064/api',
  timeout: 20000,
  headers: {}
});

apiClient.interceptors.request.use((config) => {
  const session = getSession();
  if (session?.accessToken) {
    config.headers.Authorization = `Bearer ${session.accessToken}`;
    config.headers['x-tenant-id'] = session.tenantId;
    config.headers['x-user-id'] = session.userId;
    config.headers['x-roles'] = session.role;
  } else {
    config.headers['x-tenant-id'] = import.meta.env.VITE_TENANT_ID ?? '00000000-0000-0000-0000-000000000001';
    config.headers['x-user-id'] = import.meta.env.VITE_USER_ID ?? '00000000-0000-0000-0000-000000000111';
    config.headers['x-roles'] = import.meta.env.VITE_ROLES ?? 'ComplianceAdmin';
  }

  return config;
});
