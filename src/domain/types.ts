export type RequestStatus = 'idle' | 'pending';
export type InvitationStatus = 'idle' | 'received' | 'accepted' | 'rejected';
export type SessionStatus = 'idle' | 'active' | 'finished';

export interface StudyRegistration {
  course: string;
  topic: string;
  availabilityMinutes: number;
  canHelpWith: string;
}

export interface StudentProfile {
  id: 'a12' | 'a08' | 'me';
  alias: string;
  course: string;
  topic: string;
  zone: string;
  availabilityMinutes: number;
  canHelpWith: string;
  isCurrentUser?: boolean;
}

export interface StudyRequest {
  status: RequestStatus;
  toStudentId: StudentProfile['id'] | null;
  displayTimeRemaining: string | null;
}

export interface StudyInvitation {
  status: InvitationStatus;
  fromStudentId: StudentProfile['id'] | null;
}

export interface StudySession {
  status: SessionStatus;
  memberIds: StudentProfile['id'][];
  zone: string | null;
  table: string | null;
  remainingMinutes: number | null;
}

export interface StudyResource {
  id: string;
  title: string;
  topic: string;
  sharedBy: StudentProfile['id'];
  kind: 'guide' | 'link';
  url?: string;
  content?: string[];
}

export interface DemoState {
  registration: StudyRegistration | null;
  request: StudyRequest;
  invitation: StudyInvitation;
  session: StudySession;
  resources: StudyResource[];
  notice: string | null;
}

export interface PersistedDemoState {
  version: 1;
  state: DemoState;
}
