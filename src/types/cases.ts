export type CaseStatus = 'New' | 'InReview' | 'Escalated' | 'Approved' | 'Closed' | 'Rejected';
export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface CaseListItem {
  id: string;
  caseNumber: string;
  status: CaseStatus;
  riskLevel: RiskLevel;
  priority: number;
  createdAt: string;
  slaDueAt: string | null;
  ownerUserId: string | null;
  customerFullName: string;
  isOverdue: boolean;
}

export interface CaseDetail extends CaseListItem {
  customerId: string;
  decision: string | null;
  decisionReason: string | null;
  closedAt: string | null;
}

export interface CaseEvent {
  id: string;
  type: string;
  actorUserId: string;
  at: string;
  payloadJson: string;
}

export interface CaseComment {
  id: string;
  actorUserId: string;
  at: string;
  text: string;
}

export interface Attachment {
  id: string;
  fileKey: string;
  fileName: string;
  contentType: string;
  size: number;
  tagsJson: string | null;
  sha256: string | null;
  uploadedAt: string;
  uploadedBy: string;
}

export interface Dashboard {
  openCases: number;
  overdueCases: number;
  inReviewCases: number;
  highRiskCases: number;
  averageHoursToClose: number;
  byStatus: Array<{ status: string; count: number }>;
  byAnalyst: Array<{ ownerUserId: string; count: number }>;
}

export interface CreateCasePayload {
  customerFullName: string;
  priority: number;
  riskLevel: RiskLevel;
  slaDueAt: string | null;
}

export interface SetDecisionPayload {
  decision: string;
  reason: string;
  riskLevel: RiskLevel;
}
