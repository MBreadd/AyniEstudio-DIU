export type RequestStatus = 'idle' | 'pending';
export type InvitationStatus = 'idle' | 'received' | 'accepted' | 'rejected';
export type SessionStatus = 'idle' | 'active' | 'finished';
export type ParticipationRole = 'help' | 'support';

export interface StudyPreferences {
  role: ParticipationRole;
  vibration: boolean;
}

export interface StudyGroup {
  id: string;
  floor: 1 | 2;
  course: string;
  topic: string;
  table: number;
  occupied: number;
  minutes: number;
}

export interface StudyRegistration {
  course: string;
  topic: string;
  availabilityMinutes: number;
  canHelpWith: string;
}

export interface StudentProfile {
  id: 'a12' | 'a08' | 'a19' | 'me';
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
  groupId: string | null;
  role: ParticipationRole | null;
  availabilityMinutes: number | null;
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
  groupId: string | null;
  role: ParticipationRole | null;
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
  preferences: StudyPreferences;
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
