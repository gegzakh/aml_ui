import { useQuery } from '@tanstack/react-query';
import { fetchAttachments, fetchCaseById, fetchCases, fetchComments, fetchDashboard, fetchTimeline } from '../api/cases';
import type { Attachment, CaseComment, CaseDetail, CaseEvent, CaseListItem, Dashboard } from '../types/cases';

export function useCases() {
  return useQuery<CaseListItem[]>({
    queryKey: ['cases'],
    queryFn: fetchCases
  });
}

export function useCase(id: string) {
  return useQuery<CaseDetail>({
    queryKey: ['case', id],
    queryFn: () => fetchCaseById(id),
    enabled: Boolean(id)
  });
}

export function useTimeline(id: string) {
  return useQuery<CaseEvent[]>({
    queryKey: ['timeline', id],
    queryFn: () => fetchTimeline(id),
    enabled: Boolean(id)
  });
}

export function useComments(id: string) {
  return useQuery<CaseComment[]>({
    queryKey: ['comments', id],
    queryFn: () => fetchComments(id),
    enabled: Boolean(id)
  });
}

export function useAttachments(id: string) {
  return useQuery<Attachment[]>({
    queryKey: ['attachments', id],
    queryFn: () => fetchAttachments(id),
    enabled: Boolean(id)
  });
}

export function useDashboard() {
  return useQuery<Dashboard>({
    queryKey: ['dashboard'],
    queryFn: fetchDashboard
  });
}
