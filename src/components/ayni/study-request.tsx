import { router } from 'expo-router';

import { ROLE_LABELS } from '@/components/ayni/choices';
import { ActionRow, AppButton, BodyText, InfoRow, NoticeBanner } from '@/components/ayni/ui';
import { useDemo } from '@/context/demo-context';
import { GROUP_CAPACITY, SIMPLEX_GROUP } from '@/data/mock-data';
import type { StudyGroup } from '@/domain/types';

export function StudyRequestActions({ group }: { group: StudyGroup }) {
  const { state, dispatch } = useDemo();

  if (state.session.status === 'active') {
    return <AppButton label="Ir a mi sesión" onPress={() => router.navigate('/sesion')} />;
  }
  if (state.request.status === 'pending') {
    return state.request.groupId === group.id ? (
      <PendingStudyRequest group={group} />
    ) : (
      <AppButton label="Ver mi solicitud pendiente" onPress={() => router.navigate('/sesion')} />
    );
  }
  if (group.occupied >= GROUP_CAPACITY) {
    return <AppButton disabled label="Grupo completo" />;
  }

  return (
    <>
      <BodyText muted>Se compartirá tu curso y tu rol. Espera la aceptación antes de acercarte.</BodyText>
      <AppButton
        label={state.preferences.role === 'support' ? 'Ofrecer apoyo' : group.id === SIMPLEX_GROUP.id ? 'Solicitar estudiar' : 'Solicitar unirme'}
        onPress={() => dispatch({ type: 'SEND_REQUEST', groupId: group.id })}
      />
    </>
  );
}

export function PendingStudyRequest({ group }: { group: StudyGroup }) {
  const { state, dispatch } = useDemo();
  const { role, displayTimeRemaining } = state.request;

  return (
    <>
      <NoticeBanner>
        {group.id === SIMPLEX_GROUP.id ? 'Solicitud enviada a A12.' : 'Solicitud enviada al grupo.'}
        {' '}Esperando aceptación · Vigencia simulada: {displayTimeRemaining}
      </NoticeBanner>
      {role && <InfoRow label="Tu participación" value={ROLE_LABELS[role]} />}
      <BodyText muted>Recibirás un aviso visual cuando se confirme el encuentro.</BodyText>
      <AppButton
        label="Simular aceptación del grupo"
        onPress={() => {
          dispatch({ type: 'SIMULATE_ACCEPTANCE' });
          router.navigate('/sesion');
        }}
      />
      <ActionRow>
        <AppButton label="Volver al mapa" onPress={() => router.navigate('/mapa')} variant="secondary" />
        <AppButton label="Cancelar solicitud" onPress={() => {
          dispatch({ type: 'CANCEL_REQUEST' });
          router.navigate('/mapa');
        }} variant="danger" />
      </ActionRow>
    </>
  );
}
