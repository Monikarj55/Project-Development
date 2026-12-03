export type Department = 'Engineering' | 'HR';

export type UserRole = 'employee' | 'hr';

export type ActiveTab = 'ask' | 'helpdesk' | 'mydata';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: Department;
}

export interface PolicySection {
  id: string;
  heading: string;
  answerText: string;
  excerpt: string;
  keywords: string[];
  phrases: string[];
}

export interface PolicyDocument {
  id: string;
  title: string;
  scope: 'general' | 'department';
  department?: Department;
  lastUpdated: string;
  sections: PolicySection[];
}

export interface Citation {
  index: number;
  documentId: string;
  documentTitle: string;
  sectionId: string;
  sectionHeading: string;
  excerpt: string;
}

export type AnswerStatus = 'answered' | 'access_denied' | 'not_found';

export interface AnswerResult {
  id: string;
  question: string;
  status: AnswerStatus;
  answerText: string;
  citations: Citation[];
  restrictedDepartment?: Department;
  outOfScopeHint?: string;
  askedAt: string;
}

export type FeedbackValue = 'yes' | 'no' | null;

export interface QuestionLogEntry {
  id: string;
  userEmail: string;
  question: string;
  status: AnswerStatus;
  citations: string[];
  feedback: FeedbackValue;
  askedAt: string;
}

export interface TicketDraft {
  draftId: string;
  sourceQuestion?: string;
  title: string;
  description: string;
  confirmedTicketId: string | null;
}

export interface HelpdeskTicket {
  id: string;
  draftId: string;
  userEmail: string;
  department: Department;
  title: string;
  description: string;
  status: 'Open';
  createdAt: string;
}
