import { createInitialDemoState, demoReducer } from '../src/domain/demo-reducer';
import { getPresentationGuide } from '../src/domain/presentation';
import { SCENARIO_REGISTRATION } from '../src/data/mock-data';

describe('getPresentationGuide', () => {
  it('explica el inicio y cambia al modo de búsqueda en un toque cuando ya existe registro', () => {
    const initial = createInitialDemoState();
    expect(getPresentationGuide('/', initial).title).toBe('Comienza el recorrido');

    const registered = demoReducer(initial, {
      type: 'SAVE_REGISTRATION',
      registration: SCENARIO_REGISTRATION,
    });
    expect(getPresentationGuide('/', registered).title).toBe('Busca de nuevo en un toque');
  });

  it('adapta la guía cuando la solicitud está pendiente', () => {
    let state = demoReducer(createInitialDemoState(), {
      type: 'SAVE_REGISTRATION',
      registration: SCENARIO_REGISTRATION,
    });
    state = demoReducer(state, { type: 'SEND_REQUEST', groupId: 'simplex' });

    const guide = getPresentationGuide('/estudiante/a12', state);
    expect(guide.phase).toBe(2);
    expect(guide.title).toBe('La solicitud está en espera');
    expect(guide.tasks.join(' ')).toContain('Vuelve al mapa');
  });

  it('acompaña las fases de sesión y materiales', () => {
    let state = demoReducer(createInitialDemoState(), { type: 'SIMULATE_INVITATION' });
    state = demoReducer(state, { type: 'ACCEPT_INVITATION' });

    expect(getPresentationGuide('/sesion', state).phase).toBe(3);
    expect(getPresentationGuide('/materiales', state).phase).toBe(4);
    expect(getPresentationGuide('/materiales/nuevo', state).tasks).toHaveLength(2);
  });

  it('explica el estado breve de One Tap Request', () => {
    const guide = getPresentationGuide('/mapa', createInitialDemoState(), 'searching');

    expect(guide.title).toBe('Buscando coincidencias');
    expect(guide.phase).toBe(2);
  });
});
