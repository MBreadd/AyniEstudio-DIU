import { SCENARIO_REGISTRATION } from '../src/data/mock-data';
import {
  createInitialDemoState,
  demoReducer,
  getMatchingStudents,
  restoreDemoState,
} from '../src/domain/demo-reducer';

describe('demoReducer', () => {
  it('registra el escenario y encuentra únicamente a A12', () => {
    const state = demoReducer(createInitialDemoState(), {
      type: 'SAVE_REGISTRATION',
      registration: SCENARIO_REGISTRATION,
    });

    expect(state.registration).toEqual(SCENARIO_REGISTRATION);
    expect(getMatchingStudents(state.registration).map((student) => student.alias)).toEqual(['A12']);
  });

  it('muestra el estado sin coincidencias para otro curso y tema', () => {
    const state = demoReducer(createInitialDemoState(), {
      type: 'SAVE_REGISTRATION',
      registration: {
        ...SCENARIO_REGISTRATION,
        course: 'Bases de Datos',
        topic: 'Normalización',
      },
    });

    expect(getMatchingStudents(state.registration)).toHaveLength(0);
  });

  it('evita duplicar una solicitud y permite cancelarla', () => {
    const initial = createInitialDemoState();
    const pending = demoReducer(initial, { type: 'SEND_REQUEST', studentId: 'a12' });
    const duplicate = demoReducer(pending, { type: 'SEND_REQUEST', studentId: 'a12' });
    const cancelled = demoReducer(duplicate, { type: 'CANCEL_REQUEST' });

    expect(pending.request).toEqual({
      status: 'pending',
      toStudentId: 'a12',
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
    expect(state.resources).toHaveLength(2);
  });

  it('descarta un guardado local inválido sin romper la demo', () => {
    expect(restoreDemoState({ registration: 42 }).registration).toBeNull();
    expect(restoreDemoState(null).resources).toHaveLength(1);
  });
});
