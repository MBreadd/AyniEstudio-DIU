import { router } from 'expo-router';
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

interface FormErrors {
  title?: string;
  topic?: string;
  url?: string;
}

export default function AddResourceScreen() {
  const { state, dispatch } = useDemo();
  const [title, setTitle] = useState('Práctica de inventarios');
  const [topic, setTopic] = useState('Inventarios');
  const [url, setUrl] = useState('https://example.org/inventarios.pdf');
  const [errors, setErrors] = useState<FormErrors>({});
  const canView = state.session.status === 'active';

  useEffect(() => {
    if (state.session.status !== 'active') {
      router.replace(state.registration ? '/mapa' : '/registro');
    }
  }, [state.registration, state.session.status]);

  if (!canView) return null;

  function submit() {
    const nextErrors: FormErrors = {
      title: title.trim() ? undefined : 'Escribe un título.',
      topic: topic.trim() ? undefined : 'Indica el tema del recurso.',
      url: /^https?:\/\/\S+$/i.test(url.trim()) ? undefined : 'Usa un enlace que comience con http:// o https://.',
    };
    setErrors(nextErrors);
    if (nextErrors.title || nextErrors.topic || nextErrors.url) return;

    dispatch({
      type: 'ADD_RESOURCE',
      resource: {
        id: `shared-${Date.now()}`,
        title: title.trim(),
        topic: topic.trim(),
        url: url.trim(),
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
          onChangeText={setTitle}
          value={title}
        />
        <InputField
          error={errors.topic}
          label="Tema"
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
          onChangeText={setUrl}
          value={url}
        />
        <AppButton fullWidth label="Compartir con el grupo" onPress={submit} />
      </Card>
    </AppShell>
  );
}
