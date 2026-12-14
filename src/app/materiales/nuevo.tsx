import { router, useIsFocused } from 'expo-router';
import { useEffect, useState } from 'react';

import { AppShell } from '@/components/ayni/app-shell';
import {
  AppButton,
  BodyText,
  Card,
  Eyebrow,
  InputField,
  ScreenTitle,
} from '@/components/ayni/ui';
import { Layout } from '@/constants/theme';
import { useDemo } from '@/context/demo-context';
import { getResourceUrl } from '@/domain/resource-url';

interface FormErrors {
  title?: string;
  topic?: string;
  url?: string;
}

export default function AddResourceScreen() {
  const { state, dispatch } = useDemo();
  const isFocused = useIsFocused();
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState('');
  const [url, setUrl] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const canView = state.session.status === 'active';

  useEffect(() => {
    if (!isFocused) return;
    if (state.session.status !== 'active') {
      router.replace(state.registration ? '/mapa' : '/registro');
    }
  }, [isFocused, state.registration, state.session.status]);

  if (!canView) return null;

  function submit() {
    const resourceUrl = getResourceUrl(url);
    const nextErrors: FormErrors = {
      title: title.trim() ? undefined : 'Escribe un título.',
      topic: topic.trim() ? undefined : 'Indica el tema del recurso.',
      url: resourceUrl ? undefined : 'Escribe un enlace válido que comience con http:// o https://.',
    };
    setErrors(nextErrors);
    if (nextErrors.title || nextErrors.topic || !resourceUrl) return;

    dispatch({
      type: 'ADD_RESOURCE',
      resource: {
        id: `shared-${Date.now()}`,
        title: title.trim(),
        topic: topic.trim(),
        url: resourceUrl,
        sharedBy: 'me',
        kind: 'link',
      },
    });
    router.replace('/materiales');
  }

  return (
    <AppShell maxWidth={Layout.formMax} step={4}>
      <AppButton
        label="← Materiales del grupo"
        onPress={() => router.replace('/materiales')}
        variant="ghost"
      />
      <Card>
        <Eyebrow>S07b · Repositorio</Eyebrow>
        <ScreenTitle>Añadir recurso</ScreenTitle>
        <BodyText muted>Comparte un material que tus compañeros puedan abrir fuera de la demo.</BodyText>
        <InputField
          error={errors.title}
          label="Título"
          maxLength={100}
          onChangeText={setTitle}
          value={title}
        />
        <InputField
          error={errors.topic}
          label="Tema"
          maxLength={100}
          onChangeText={setTopic}
          value={topic}
        />
        <InputField
          autoCapitalize="none"
          autoCorrect={false}
          error={errors.url}
          helper="Usa un enlace que tus compañeros puedan abrir."
          keyboardType="url"
          label="Enlace al material"
          maxLength={1800}
          onChangeText={setUrl}
          value={url}
        />
        <AppButton fullWidth label="Compartir con el grupo" onPress={submit} />
      </Card>
    </AppShell>
  );
}
