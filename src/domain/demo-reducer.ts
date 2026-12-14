import { INITIAL_RESOURCES, SESSION_FIXTURE, STUDENTS } from '@/data/mock-data';
import type {
  DemoState,
  InvitationStatus,
  SessionStatus,
  StudentProfile,
  StudyRegistration,
  StudyResource,
} from '@/domain/types';

export type DemoAction =
  | { type: 'HYDRATE'; state: DemoState }
  | { type: 'SAVE_REGISTRATION'; registration: StudyRegistration }
  | { type: 'SEND_REQUEST'; studentId: StudentProfile['id'] }
  | { type: 'CANCEL_REQUEST' }
  | { type: 'SIMULATE_INVITATION' }
  | { type: 'ACCEPT_INVITATION' }
  | { type: 'REJECT_INVITATION' }
  | { type: 'ADD_RESOURCE'; resource: StudyResource }
  | { type: 'FINISH_SESSION' }
  | { type: 'RETURN_TO_MAP' }
  | { type: 'CLEAR_NOTICE' }
  | { type: 'RESET_DEMO' };

export function createInitialDemoState(): DemoState {
  return {
    registration: null,
    request: { status: 'idle', toStudentId: null, displayTimeRemaining: null },
    invitation: { status: 'idle', fromStudentId: null },
    session: {
      status: 'idle',
      memberIds: [],
      zone: null,
      table: null,
      remainingMinutes: null,
    },
    resources: INITIAL_RESOURCES.map((resource) => ({
      ...resource,
      content: resource.content ? [...resource.content] : undefined,
    })),
    notice: null,
  };
}

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'HYDRATE':
      return action.state;
    case 'SAVE_REGISTRATION':
      return {
        ...state,
        registration: cleanRegistration(action.registration),
        request: { status: 'idle', toStudentId: null, displayTimeRemaining: null },
        invitation: { status: 'idle', fromStudentId: null },
        session: createInitialDemoState().session,
        notice: null,
      };
    case 'SEND_REQUEST':
      if (state.request.status === 'pending') return state;
      return {
        ...state,
        request: {
          status: 'pending',
          toStudentId: action.studentId,
          displayTimeRemaining: '01:58',
        },
        notice: null,
      };
    case 'CANCEL_REQUEST':
      return {
        ...state,
        request: { status: 'idle', toStudentId: null, displayTimeRemaining: null },
        notice: 'Solicitud cancelada. Puedes elegir otro compañero.',
      };
    case 'SIMULATE_INVITATION':
      return {
        ...state,
        invitation: { status: 'received', fromStudentId: 'a08' },
        notice: null,
      };
    case 'ACCEPT_INVITATION':
      return {
        ...state,
        request: { status: 'idle', toStudentId: null, displayTimeRemaining: null },
        invitation: { status: 'accepted', fromStudentId: 'a08' },
        session: { status: 'active', ...SESSION_FIXTURE },
        notice: null,
      };
    case 'REJECT_INVITATION':
      return {
        ...state,
        invitation: { status: 'rejected', fromStudentId: 'a08' },
        notice: 'Invitación rechazada',
      };
    case 'ADD_RESOURCE':
      if (state.resources.some((resource) => resource.id === action.resource.id)) return state;
      return {
        ...state,
        resources: [action.resource, ...state.resources],
        notice: 'Recurso compartido con el grupo',
      };
    case 'FINISH_SESSION':
      return {
        ...state,
        session: { ...state.session, status: 'finished' },
        notice: null,
      };
    case 'RETURN_TO_MAP':
      return {
        ...state,
        request: { status: 'idle', toStudentId: null, displayTimeRemaining: null },
        invitation: { status: 'idle', fromStudentId: null },
        session: createInitialDemoState().session,
        notice: null,
      };
    case 'CLEAR_NOTICE':
      return { ...state, notice: null };
    case 'RESET_DEMO':
      return createInitialDemoState();
    default:
      return state;
  }
}

export function getMatchingStudents(registration: StudyRegistration | null): StudentProfile[] {
  if (!registration) return [];
  return Object.values(STUDENTS).filter(
    (student) =>
      !student.isCurrentUser &&
      student.id === 'a12' &&
      normalize(student.course) === normalize(registration.course) &&
      normalize(student.topic) === normalize(registration.topic),
  );
}

export function restoreDemoState(candidate: unknown): DemoState {
  const fallback = createInitialDemoState();
  if (!isRecord(candidate)) return fallback;

  const registration = readRegistration(candidate.registration);
  const request = isRecord(candidate.request)
    ? {
        status: candidate.request.status === 'pending' ? ('pending' as const) : ('idle' as const),
        toStudentId: isStudentId(candidate.request.toStudentId) ? candidate.request.toStudentId : null,
        displayTimeRemaining:
          typeof candidate.request.displayTimeRemaining === 'string'
            ? candidate.request.displayTimeRemaining
            : null,
      }
    : fallback.request;
  const invitationStatus = readInvitationStatus(
    isRecord(candidate.invitation) ? candidate.invitation.status : undefined,
  );
  const sessionStatus = readSessionStatus(
    isRecord(candidate.session) ? candidate.session.status : undefined,
  );
  const resources = Array.isArray(candidate.resources)
    ? candidate.resources.filter(isStudyResource)
    : fallback.resources;

  return {
    registration,
    request,
    invitation: {
      status: invitationStatus,
      fromStudentId:
        isRecord(candidate.invitation) && isStudentId(candidate.invitation.fromStudentId)
          ? candidate.invitation.fromStudentId
          : null,
    },
    session: {
      status: sessionStatus,
      memberIds:
        isRecord(candidate.session) && Array.isArray(candidate.session.memberIds)
          ? candidate.session.memberIds.filter(isStudentId)
          : [],
      zone:
        isRecord(candidate.session) && typeof candidate.session.zone === 'string'
          ? candidate.session.zone
          : null,
      table:
        isRecord(candidate.session) && typeof candidate.session.table === 'string'
          ? candidate.session.table
          : null,
      remainingMinutes:
        isRecord(candidate.session) && typeof candidate.session.remainingMinutes === 'number'
          ? candidate.session.remainingMinutes
          : null,
    },
    resources: resources.length > 0 ? resources : fallback.resources,
    notice: typeof candidate.notice === 'string' ? candidate.notice : null,
  };
}

function cleanRegistration(registration: StudyRegistration): StudyRegistration {
  return {
    course: registration.course.trim(),
    topic: registration.topic.trim(),
    availabilityMinutes: registration.availabilityMinutes,
    canHelpWith: registration.canHelpWith.trim(),
  };
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLocaleLowerCase('es');
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isStudentId(value: unknown): value is StudentProfile['id'] {
  return value === 'a12' || value === 'a08' || value === 'me';
}

function readRegistration(value: unknown): StudyRegistration | null {
  if (!isRecord(value)) return null;
  if (
    typeof value.course !== 'string' ||
    typeof value.topic !== 'string' ||
    typeof value.availabilityMinutes !== 'number' ||
    typeof value.canHelpWith !== 'string'
  ) {
    return null;
  }
  return cleanRegistration({
    course: value.course,
    topic: value.topic,
    availabilityMinutes: value.availabilityMinutes,
    canHelpWith: value.canHelpWith,
  });
}

function readInvitationStatus(value: unknown): InvitationStatus {
  return value === 'received' || value === 'accepted' || value === 'rejected' ? value : 'idle';
}

function readSessionStatus(value: unknown): SessionStatus {
  return value === 'active' || value === 'finished' ? value : 'idle';
}

function isStudyResource(value: unknown): value is StudyResource {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    typeof value.topic === 'string' &&
    isStudentId(value.sharedBy) &&
    (value.kind === 'guide' || value.kind === 'link') &&
    (value.url === undefined || typeof value.url === 'string') &&
    (value.content === undefined ||
      (Array.isArray(value.content) && value.content.every((item) => typeof item === 'string')))
  );
}
