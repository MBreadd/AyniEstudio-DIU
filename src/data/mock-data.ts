import type { StudentProfile, StudyRegistration, StudyResource } from '@/domain/types';

export const SCENARIO_REGISTRATION: StudyRegistration = {
  course: 'Investigación Operativa',
  topic: 'Método simplex',
  availabilityMinutes: 30,
  canHelpWith: 'Inventarios',
};

export const STUDENTS: Record<StudentProfile['id'], StudentProfile> = {
  a12: {
    id: 'a12',
    alias: 'A12',
    course: 'Investigación Operativa',
    topic: 'Método simplex',
    zone: 'Zona B',
    availabilityMinutes: 25,
    canHelpWith: 'Método simplex',
  },
  a08: {
    id: 'a08',
    alias: 'A08',
    course: 'Investigación Operativa',
    topic: 'Método simplex',
    zone: 'Zona B',
    availabilityMinutes: 30,
    canHelpWith: 'Inventarios',
  },
  me: {
    id: 'me',
    alias: 'Tú',
    course: 'Investigación Operativa',
    topic: 'Método simplex',
    zone: 'Zona B',
    availabilityMinutes: 30,
    canHelpWith: 'Inventarios',
    isCurrentUser: true,
  },
};

export const INITIAL_RESOURCES: StudyResource[] = [
  {
    id: 'simplex-guide',
    title: 'Guía del método simplex',
    topic: 'Método simplex',
    sharedBy: 'a12',
    kind: 'guide',
    content: [
      'Identifica la variable entrante según el criterio de la fila objetivo de tu tabla. Para elegir la variable saliente, compara los cocientes entre el término independiente y los coeficientes positivos de la columna entrante.',
      'Normaliza la fila pivote y elimina los demás valores de la columna. Revisa el criterio de optimalidad antes de repetir.',
    ],
  },
];

export const SESSION_FIXTURE = {
  memberIds: ['a12', 'a08', 'me'] as StudentProfile['id'][],
  zone: 'Zona B',
  table: 'Mesa 6',
  remainingMinutes: 24,
} as const;
