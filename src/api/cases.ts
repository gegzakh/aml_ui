import { apiClient } from './client';
import type {
  Attachment,
  CaseComment,
  CaseDetail,
  CaseEvent,
  CaseListItem,
  CreateCasePayload,
  Dashboard,
  SetDecisionPayload
} from '../types/cases';

export async function fetchCases(): Promise<CaseListItem[]> {
  const response = await apiClient.get<CaseListItem[]>('/cases');
  return response.data;
}

export async function createCase(payload: CreateCasePayload): Promise<CaseDetail> {
  const response = await apiClient.post<CaseDetail>('/cases', payload);
  return response.data;
}

export async function fetchCaseById(id: string): Promise<CaseDetail> {
  const response = await apiClient.get<CaseDetail>(`/cases/${id}`);
  return response.data;
}

export async function assignCase(id: string, ownerUserId: string): Promise<CaseDetail> {
  const response = await apiClient.post<CaseDetail>(`/cases/${id}/assign`, { ownerUserId });
  return response.data;
}

export async function updateCaseStatus(id: string, status: string): Promise<CaseDetail> {
  const response = await apiClient.post<CaseDetail>(`/cases/${id}/status`, { status });
  return response.data;
}

export async function setCaseDecision(id: string, payload: SetDecisionPayload): Promise<CaseDetail> {
  const response = await apiClient.post<CaseDetail>(`/cases/${id}/decision`, payload);
  return response.data;
}

export async function approveCase(id: string): Promise<CaseDetail> {
  const response = await apiClient.post<CaseDetail>(`/cases/${id}/approve`);
  return response.data;
}

export async function closeCase(id: string): Promise<CaseDetail> {
  const response = await apiClient.post<CaseDetail>(`/cases/${id}/close`);
  return response.data;
}

export async function fetchTimeline(id: string): Promise<CaseEvent[]> {
  const response = await apiClient.get<CaseEvent[]>(`/cases/${id}/timeline`);
  return response.data;
}

export async function fetchComments(id: string): Promise<CaseComment[]> {
  const response = await apiClient.get<CaseComment[]>(`/cases/${id}/comments`);
  return response.data;
}

export async function addComment(id: string, text: string): Promise<CaseComment> {
  const response = await apiClient.post<CaseComment>(`/cases/${id}/comments`, { text });
  return response.data;
}

export async function fetchAttachments(id: string): Promise<Attachment[]> {
  const response = await apiClient.get<Attachment[]>(`/cases/${id}/attachments`);
  return response.data;
}

export async function addAttachmentMetadata(
  id: string,
  payload: {
    fileKey: string;
    fileName: string;
    contentType: string;
    size: number;
    tagsJson?: string;
    sha256?: string;
  }
): Promise<Attachment> {
  const response = await apiClient.post<Attachment>(`/cases/${id}/attachments/complete`, payload);
  return response.data;
}

export async function fetchDashboard(): Promise<Dashboard> {
  const response = await apiClient.get<Dashboard>('/dashboard');
  return response.data;
}

export async function importAlertsCsv(file: File): Promise<{ imported: number; skipped: number; createdCases: number }> {
  const form = new FormData();
  form.append('file', file);
  const response = await apiClient.post('/import/alerts/csv', form, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
}

export async function fetchSlaSettings(): Promise<{ lowRiskHours: number; mediumRiskHours: number; highRiskHours: number }> {
  const response = await apiClient.get('/admin/sla-settings');
  return response.data;
}

export async function updateSlaSettings(payload: {
  lowRiskHours: number;
  mediumRiskHours: number;
  highRiskHours: number;
}): Promise<{ lowRiskHours: number; mediumRiskHours: number; highRiskHours: number }> {
  const response = await apiClient.post('/admin/sla-settings', payload);
  return response.data;
}

export async function exportEvidencePack(id: string): Promise<void> {
  const response = await apiClient.get(`/cases/${id}/export/evidence-pack`, {
    responseType: 'blob'
  });

  const url = URL.createObjectURL(response.data);
  const link = document.createElement('a');
  link.href = url;
  link.download = `evidence-pack-${id}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
