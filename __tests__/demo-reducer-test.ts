import { SCENARIO_REGISTRATION } from '../src/data/mock-data';
import {
  createInitialDemoState,
  demoReducer,
  getLibraryGroups,
  restoreDemoState,
} from '../src/domain/demo-reducer';
import { getResourceUrl } from '../src/domain/resource-url';

describe('demoReducer', () => {
  it('registra el escenario y encuentra únicamente a A12', () => {
    const state = demoReducer(createInitialDemoState(), {
      type: 'SAVE_REGISTRATION',
      registration: SCENARIO_REGISTRATION,
    });

    expect(state.registration).toEqual(SCENARIO_REGISTRATION);
    expect(getLibraryGroups(SCENARIO_REGISTRATION.course, SCENARIO_REGISTRATION.topic, 1, false)
      .map((group) => group.id)).toEqual(['simplex']);
  });

  it('muestra el estado sin coincidencias para otro curso y tema', () => {
    expect(getLibraryGroups(SCENARIO_REGISTRATION.course, 'Inventarios', 1, false)).toHaveLength(0);
  });

  it('evita duplicar una solicitud y permite cancelarla', () => {
    const initial = createInitialDemoState();
    const pending = demoReducer(initial, { type: 'SEND_REQUEST', groupId: 'simplex' });
    const duplicate = demoReducer(pending, { type: 'SEND_REQUEST', groupId: '1' });
    const cancelled = demoReducer(duplicate, { type: 'CANCEL_REQUEST' });

    expect(pending.request).toEqual({
      status: 'pending',
      groupId: 'simplex',
      role: 'help',
      availabilityMinutes: 30,
      displayTimeRemaining: '01:58',
    });
    expect(duplicate).toBe(pending);
    expect(cancelled.request.status).toBe('idle');
    expect(cancelled.notice).toContain('Solicitud cancelada');
  });

  it('forma la sesión de tres integrantes al aceptar la invitación', () => {
    const invited = demoReducer(createInitialDemoState(), { type: 'SIMULATE_INVITATION' });
    const active = demoReducer(invited, { type: 'ACCEPT_INVITATION' });

    expect(active.session.status).toBe('active');
    expect(active.session.memberIds).toEqual(['a12', 'a08', 'me']);
    expect(active.session.zone).toBe('Zona B');
    expect(active.session.table).toBe('Mesa 6');
    expect(active.session.remainingMinutes).toBe(24);
  });

  it('agrega un recurso, finaliza y permite volver al mapa', () => {
    let state = demoReducer(createInitialDemoState(), { type: 'SIMULATE_INVITATION' });
    state = demoReducer(state, { type: 'ACCEPT_INVITATION' });
    state = demoReducer(state, {
      type: 'ADD_RESOURCE',
      resource: {
        id: 'inventory-practice',
        title: 'Práctica de inventarios',
        topic: 'Inventarios',
        url: 'https://example.org/inventarios.pdf',
        sharedBy: 'me',
        kind: 'link',
      },
    });
    expect(state.resources).toHaveLength(2);
    expect(state.notice).toBe('Recurso compartido con el grupo');

    state = demoReducer(state, { type: 'FINISH_SESSION' });
    expect(state.session.status).toBe('finished');

    state = demoReducer(state, { type: 'RETURN_TO_MAP' });
    expect(state.session.status).toBe('idle');
    expect(state.resources).toHaveLength(1);
  });

  it('descarta un guardado local inválido sin romper la demo', () => {
    expect(restoreDemoState({ registration: 42 }).registration).toBeNull();
    expect(restoreDemoState(null).resources).toHaveLength(1);
  });

  it('filtra grupos por piso y cupos, y bloquea solicitudes al grupo completo', () => {
    const initial = createInitialDemoState();
    expect(getLibraryGroups('Bases de Datos', '', 1, false).map(({ id }) => id)).toEqual(['4', '6']);
    expect(getLibraryGroups('Bases de Datos', '', 1, true).map(({ id }) => id)).toEqual(['6']);
    expect(getLibraryGroups('Bases de Datos', '', 2, true).map(({ id }) => id)).toEqual(['9', '12']);
    expect(demoReducer(initial, { type: 'SEND_REQUEST', groupId: '4' })).toBe(initial);
  });

  it('mantiene el rol aceptado aunque cambien las preferencias y recupera un grupo sin materiales', () => {
    let state = demoReducer(createInitialDemoState(), {
      type: 'SAVE_PREFERENCES',
      preferences: { role: 'support', vibration: false },
    });
    state = demoReducer(state, { type: 'SEND_REQUEST', groupId: '8' });
    expect(state.session.table).toBeNull();
    state = demoReducer(state, {
      type: 'SAVE_PREFERENCES',
      preferences: { role: 'help', vibration: false },
    });
    state = demoReducer(state, { type: 'SIMULATE_ACCEPTANCE' });
    const restored = restoreDemoState(state);
    expect(restored.session.role).toBe('support');
    expect(restored.session.table).toBe('Mesa 8');
    expect(restored.session.memberIds).toHaveLength(4);
    expect(restored.resources).toEqual([]);
    expect(restored.preferences).toEqual({ role: 'help', vibration: false });
  });

  it('recupera una solicitud de A12 guardada antes de los roles', () => {
    const restored = restoreDemoState({
      registration: SCENARIO_REGISTRATION,
      request: { status: 'pending', toStudentId: 'a12', displayTimeRemaining: '01:58' },
    });
    expect(restored.request).toMatchObject({ status: 'pending', groupId: 'simplex', role: 'help' });
  });
});

it('normaliza enlaces válidos y descarta esquemas o destinos incompletos', () => {
  expect(getResourceUrl(' HTTPS://example.org/apuntes.pdf ')).toBe('https://example.org/apuntes.pdf');
  expect(getResourceUrl('https://?id=1')).toBeNull();
  expect(getResourceUrl('javascript:alert(1)')).toBeNull();
});
