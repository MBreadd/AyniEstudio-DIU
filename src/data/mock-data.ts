import type { StudentProfile, StudyGroup, StudyRegistration, StudyResource } from '@/domain/types';

export const SCENARIO_REGISTRATION: StudyRegistration = {
  course: 'Investigación Operativa',
  topic: 'Método simplex',
  availabilityMinutes: 30,
  canHelpWith: '',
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
  a19: {
    id: 'a19',
    alias: 'A19',
    course: '',
    topic: '',
    zone: '',
    availabilityMinutes: 0,
    canHelpWith: '',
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

export const GROUP_CAPACITY = 4;
export const SIMPLEX_GROUP: StudyGroup = {
  id: 'simplex',
  floor: 1,
  course: STUDENTS.a12.course,
  topic: STUDENTS.a12.topic,
  table: 6,
  occupied: 2,
  minutes: STUDENTS.a12.availabilityMinutes,
};

export const LIBRARY_GROUPS: StudyGroup[] = [
  { id: '1', floor: 1, course: 'Cálculo', topic: 'Derivadas e integrales', table: 1, occupied: 2, minutes: 20 },
  { id: '2', floor: 1, course: 'Cálculo', topic: 'Límites y continuidad', table: 2, occupied: 3, minutes: 15 },
  { id: '3', floor: 1, course: 'Física', topic: 'Leyes de Newton', table: 3, occupied: 2, minutes: 30 },
  { id: '4', floor: 1, course: 'Bases de datos', topic: 'Consultas SQL', table: 4, occupied: 4, minutes: 20 },
  { id: '5', floor: 1, course: 'Cálculo', topic: 'Ejercicios de aplicación', table: 5, occupied: 1, minutes: 30 },
  { id: '6', floor: 1, course: 'Bases de datos', topic: 'Modelo relacional', table: 6, occupied: 2, minutes: 20 },
  { id: '7', floor: 2, course: 'Física', topic: 'Trabajo y energía', table: 7, occupied: 2, minutes: 20 },
  { id: '8', floor: 2, course: 'Cálculo', topic: 'Integrales definidas', table: 8, occupied: 3, minutes: 30 },
  { id: '9', floor: 2, course: 'Bases de datos', topic: 'Normalización', table: 9, occupied: 2, minutes: 15 },
  { id: '10', floor: 2, course: 'Física', topic: 'Movimiento circular', table: 10, occupied: 4, minutes: 20 },
  { id: '11', floor: 2, course: 'Cálculo', topic: 'Series', table: 11, occupied: 2, minutes: 20 },
  { id: '12', floor: 2, course: 'Bases de datos', topic: 'Claves y relaciones', table: 12, occupied: 1, minutes: 30 },
];

export function findStudyGroup(id: string | null | undefined): StudyGroup | undefined {
  return id === SIMPLEX_GROUP.id ? SIMPLEX_GROUP : LIBRARY_GROUPS.find((group) => group.id === id);
}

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
