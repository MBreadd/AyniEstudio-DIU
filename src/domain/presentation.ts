import type { DemoState } from '@/domain/types';

export interface PresentationGuideContent {
  phase: 1 | 2 | 3 | 4;
  eyebrow: string;
  title: string;
  description: string;
  tasks: string[];
  tip: string;
}

export function getPresentationGuide(
  pathname: string,
  state: DemoState,
  variant?: 'searching',
): PresentationGuideContent {
  if (pathname === '/mapa' && variant === 'searching') {
    return {
      phase: 2,
      eyebrow: 'One Tap Request',
      title: 'Buscando coincidencias',
      description: 'La demo compara tema, disponibilidad y zona con los datos simulados.',
      tasks: ['Espera un instante.', 'Observa cómo aparece el resultado A12.'],
      tip: 'La búsqueda breve hace visible la acción sin añadir una pantalla nueva al entregable.',
    };
  }

  if (pathname === '/registro') {
    return {
      phase: 1,
      eyebrow: 'Configura tu búsqueda',
      title: 'Cuéntanos qué estudias',
      description: 'El registro conserva la tarea original y prepara la búsqueda en un solo toque.',
      tasks: [
        'Revisa el curso y el tema.',
        'Elige cuánto tiempo tienes disponible.',
        'Pulsa “Guardar e iniciar búsqueda”.',
      ],
      tip: 'Prueba Bases de Datos + Normalización para mostrar el estado sin coincidencias.',
    };
  }

  if (pathname.startsWith('/estudiante/')) {
    const pending = state.request.status === 'pending';
    return {
      phase: 2,
      eyebrow: pending ? 'Solicitud silenciosa' : 'Coincidencia encontrada',
      title: pending ? 'La solicitud está en espera' : 'Revisa antes de solicitar',
      description: pending
        ? 'A12 recibió la solicitud mock. Todavía no se revela una mesa ni se crea una sesión.'
        : 'El alias, el tema y la zona permiten decidir sin exponer información personal.',
      tasks: pending
        ? ['Comprueba el tiempo de vigencia.', 'Vuelve al mapa para continuar la demostración.']
        : ['Revisa la compatibilidad.', 'Pulsa “Solicitar estudiar”.'],
      tip: pending
        ? 'La demo evita solicitudes duplicadas y permite cancelar.'
        : 'La mesa exacta solo aparece después de aceptar una invitación.',
    };
  }

  if (pathname === '/invitacion') {
    return {
      phase: 2,
      eyebrow: 'Invitación recibida',
      title: 'Tú conservas el control',
      description: 'A08 propone estudiar el mismo tema en la Zona B.',
      tasks: ['Revisa el tema y la zona.', 'Acepta para formar el microgrupo.'],
      tip: 'Rechazar mantiene el registro y devuelve al mapa.',
    };
  }

  if (pathname === '/sesion') {
    return {
      phase: 3,
      eyebrow: 'Microgrupo activo',
      title: 'Coordina la sesión',
      description: 'Ahora sí se revelan la mesa y los integrantes del grupo temporal.',
      tasks: [
        'Abre el perfil de un integrante.',
        'Consulta en qué puede ayudar.',
        'Entra a los materiales del grupo.',
      ],
      tip: 'El escenario mantiene 24 minutos para que la exposición sea repetible.',
    };
  }

  if (pathname === '/materiales/nuevo') {
    return {
      phase: 4,
      eyebrow: 'Recurso compartido',
      title: 'Aporta al grupo',
      description: 'El formulario ya contiene un recurso de ejemplo listo para demostrar.',
      tasks: ['Revisa título, tema y enlace.', 'Pulsa “Compartir con el grupo”.'],
      tip: 'El recurso se guarda localmente y aparece de inmediato en la lista.',
    };
  }

  if (pathname === '/materiales') {
    return {
      phase: 4,
      eyebrow: 'Repositorio temporal',
      title: 'Comparte lo que ayuda',
      description: 'Los recursos pertenecen al microgrupo y siguen siendo datos simulados.',
      tasks: ['Abre la guía del método simplex.', 'Añade la práctica de inventarios.'],
      tip: 'Regresa a la sesión cuando termines de revisar los materiales.',
    };
  }

  if (pathname === '/finalizada') {
    return {
      phase: 4,
      eyebrow: 'Recorrido completado',
      title: 'La sesión terminó',
      description: 'El usuario salió del grupo y puede volver al mapa o reiniciar la demo.',
      tasks: ['Comprueba el mensaje final.', 'Reinicia si deseas repetir la exposición.'],
      tip: 'Todo el recorrido funciona sin backend ni información real.',
    };
  }

  if (pathname === '/mapa') {
    const pending = state.request.status === 'pending';
    return {
      phase: 2,
      eyebrow: pending ? 'Solicitud enviada' : 'Búsqueda activa',
      title: pending ? 'Continúa el escenario' : 'Explora la coincidencia',
      description: pending
        ? 'La petición a A12 sigue pendiente. La invitación de A08 permite probar la otra rama.'
        : 'La búsqueda mock encuentra a A12 en la Zona B.',
      tasks: pending
        ? ['Revisa la solicitud pendiente.', 'Simula la invitación recibida de A08.']
        : ['Abre el resultado A12.', 'Revisa su perfil y envía la solicitud.'],
      tip: 'Editar el registro vuelve a ejecutar las reglas de coincidencia.',
    };
  }

  const hasRegistration = Boolean(state.registration);
  return {
    phase: 1,
    eyebrow: 'Biblioteca Central',
    title: hasRegistration ? 'Busca de nuevo en un toque' : 'Comienza el recorrido',
    description: hasRegistration
      ? 'Tus preferencias están guardadas y listas para reutilizarse.'
      : 'AyniEstudio conecta estudiantes cercanos sin interrumpir el ambiente de estudio.',
    tasks: hasRegistration
      ? ['Pulsa “Buscar en un toque”.', 'Observa cómo aparece la coincidencia A12.']
      : ['Pulsa “Iniciar búsqueda”.', 'Completa el registro académico.'],
    tip: 'Los alias y ubicaciones de esta demostración son completamente ficticios.',
  };
}
