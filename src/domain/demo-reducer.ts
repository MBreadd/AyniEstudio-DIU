import {
  findStudyGroup,
  GROUP_CAPACITY,
  INITIAL_RESOURCES,
  LIBRARY_GROUPS,
  SCENARIO_REGISTRATION,
  SESSION_FIXTURE,
  SIMPLEX_GROUP,
} from '@/data/mock-data';
import type {
  DemoState,
  InvitationStatus,
  ParticipationRole,
  SessionStatus,
  StudentProfile,
  StudyGroup,
  StudyPreferences,
  StudyRegistration,
  StudyResource,
} from '@/domain/types';

export type DemoAction =
  | { type: 'HYDRATE'; state: DemoState }
  | { type: 'SAVE_REGISTRATION'; registration: StudyRegistration; role?: ParticipationRole }
  | { type: 'SAVE_PREFERENCES'; preferences: StudyPreferences }
  | { type: 'SEND_REQUEST'; groupId: string }
  | { type: 'SIMULATE_ACCEPTANCE' }
  | { type: 'CANCEL_REQUEST' }
  | { type: 'SIMULATE_INVITATION' }
  | { type: 'ACCEPT_INVITATION' }
  | { type: 'REJECT_INVITATION' }
  | { type: 'ADD_RESOURCE'; resource: StudyResource }
  | { type: 'FINISH_SESSION' }
  | { type: 'RETURN_TO_MAP' }
  | { type: 'CLEAR_NOTICE' }
  | { type: 'RESET_DEMO' };

const EMPTY_REQUEST = {
  status: 'idle',
  groupId: null,
  role: null,
  availabilityMinutes: null,
  displayTimeRemaining: null,
} as const;

export function createInitialDemoState(): DemoState {
  return {
    preferences: { role: 'help', vibration: true },
    registration: null,
    request: EMPTY_REQUEST,
    invitation: { status: 'idle', fromStudentId: null },
    session: {
      status: 'idle',
      memberIds: [],
      zone: null,
      table: null,
      remainingMinutes: null,
      groupId: null,
      role: null,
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
        preferences: { ...state.preferences, role: action.role ?? state.preferences.role },
        notice: null,
      };
    case 'SAVE_PREFERENCES':
      return { ...state, preferences: action.preferences };
    case 'SEND_REQUEST': {
      const group = findStudyGroup(action.groupId);
      if (!group || group.occupied >= GROUP_CAPACITY ||
          state.request.status === 'pending' || state.session.status === 'active') {
        return state;
      }
      return {
        ...state,
        registration: state.registration ?? { ...SCENARIO_REGISTRATION, course: group.course, topic: group.topic },
        request: {
          status: 'pending',
          groupId: group.id,
          role: state.preferences.role,
          availabilityMinutes: state.registration?.availabilityMinutes ?? SCENARIO_REGISTRATION.availabilityMinutes,
          displayTimeRemaining: '01:58',
        },
        notice: null,
      };
    }
    case 'SIMULATE_ACCEPTANCE': {
      const group = findStudyGroup(state.request.groupId);
      if (!group || state.request.status !== 'pending' || state.session.status === 'active') return state;

      const peers: StudentProfile['id'][] = ['a12', 'a08', 'a19'];
      return {
        ...state,
        request: EMPTY_REQUEST,
        invitation: { status: 'idle', fromStudentId: null },
        session: {
          status: 'active',
          groupId: group.id,
          role: state.request.role ?? state.preferences.role,
          memberIds: [...peers.slice(0, group.occupied), 'me'],
          zone: group.id === SIMPLEX_GROUP.id ? SESSION_FIXTURE.zone : `Piso ${group.floor}`,
          table: `Mesa ${group.table}`,
          remainingMinutes: Math.min(group.minutes, state.request.availabilityMinutes ?? group.minutes),
        },
        resources: group.id === SIMPLEX_GROUP.id ? INITIAL_RESOURCES : [],
        notice: 'El grupo aceptó tu solicitud (simulación).',
      };
    }
    case 'CANCEL_REQUEST':
      if (state.request.status !== 'pending') return state;
      return {
        ...state,
        request: EMPTY_REQUEST,
        notice: 'Solicitud cancelada. Puedes elegir otro compañero.',
      };
    case 'SIMULATE_INVITATION':
      if (state.session.status === 'active') return state;
      return {
        ...state,
        registration: state.registration ?? SCENARIO_REGISTRATION,
        invitation: { status: 'received', fromStudentId: 'a08' },
        notice: null,
      };
    case 'ACCEPT_INVITATION':
      if (state.invitation.status !== 'received' || state.session.status === 'active') return state;
      return {
        ...state,
        request: EMPTY_REQUEST,
        invitation: { status: 'accepted', fromStudentId: 'a08' },
        session: { status: 'active', ...SESSION_FIXTURE, groupId: SIMPLEX_GROUP.id, role: state.preferences.role },
        resources: INITIAL_RESOURCES,
        notice: null,
      };
    case 'REJECT_INVITATION':
      return {
        ...state,
        invitation: { status: 'rejected', fromStudentId: 'a08' },
        notice: 'Invitación rechazada',
      };
    case 'ADD_RESOURCE':
      if (state.session.status !== 'active' || state.resources.some((resource) => resource.id === action.resource.id)) return state;
      return {
        ...state,
        resources: [action.resource, ...state.resources],
        notice: 'Recurso compartido con el grupo',
      };
    case 'FINISH_SESSION':
      if (state.session.status !== 'active') return state;
      return {
        ...state,
        session: { ...state.session, status: 'finished' },
        resources: INITIAL_RESOURCES,
        notice: null,
      };
    case 'RETURN_TO_MAP':
      return {
        ...state,
        request: EMPTY_REQUEST,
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

export function getLibraryGroups(course: string, topic: string, floor: StudyGroup['floor'], openOnly: boolean) {
  const groups = LIBRARY_GROUPS.filter((group) =>
    group.floor === floor && normalize(group.course) === normalize(course) &&
    (!openOnly || group.occupied < GROUP_CAPACITY),
  );
  if (floor === SIMPLEX_GROUP.floor &&
      normalize(course).includes(normalize(SIMPLEX_GROUP.course)) &&
      (!topic.trim() || normalize(topic).includes('simplex'))) {
    return [SIMPLEX_GROUP, ...groups];
  }
  return groups;
}

export function restoreDemoState(candidate: unknown): DemoState {
  const fallback = createInitialDemoState();
  if (!isRecord(candidate)) return fallback;

  const registration = readRegistration(candidate.registration);
  const preferences = isRecord(candidate.preferences)
    ? { role: readRole(candidate.preferences.role), vibration: candidate.preferences.vibration !== false }
    : fallback.preferences;
  const savedRequest = isRecord(candidate.request) ? candidate.request : null;
  const requestGroup = findStudyGroup(
    typeof savedRequest?.groupId === 'string'
      ? savedRequest.groupId
      : savedRequest?.toStudentId === 'a12' ? SIMPLEX_GROUP.id : null,
  );
  const request = savedRequest?.status === 'pending' && registration && requestGroup
    ? {
        status: 'pending' as const,
        groupId: requestGroup.id,
        role: readRole(savedRequest.role ?? preferences.role),
        availabilityMinutes: typeof savedRequest.availabilityMinutes === 'number'
          ? savedRequest.availabilityMinutes
          : registration.availabilityMinutes,
        displayTimeRemaining: '01:58',
      }
    : EMPTY_REQUEST;
  const invitationStatus = readInvitationStatus(
    isRecord(candidate.invitation) ? candidate.invitation.status : undefined,
  );
  const sessionStatus = readSessionStatus(
    isRecord(candidate.session) ? candidate.session.status : undefined,
  );
  const resources = Array.isArray(candidate.resources)
    ? candidate.resources.filter(isStudyResource)
    : undefined;
  const savedGroupId = isRecord(candidate.session) ? candidate.session.groupId : null;
  const groupId = sessionStatus === 'idle'
    ? null
    : findStudyGroup(typeof savedGroupId === 'string' ? savedGroupId : null)?.id ?? SIMPLEX_GROUP.id;

  return {
    preferences,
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
      groupId,
      role: sessionStatus === 'idle'
        ? null
        : readRole(isRecord(candidate.session) ? candidate.session.role ?? preferences.role : preferences.role),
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
    resources: sessionStatus === 'active'
      ? resources ?? (groupId === SIMPLEX_GROUP.id ? fallback.resources : [])
      : fallback.resources,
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
  return value === 'a12' || value === 'a08' || value === 'a19' || value === 'me';
}

function readRole(value: unknown): ParticipationRole {
  return value === 'support' ? 'support' : 'help';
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
