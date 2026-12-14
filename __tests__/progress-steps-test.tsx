import { render } from '@testing-library/react-native';

import { ProgressSteps } from '../src/components/ayni/app-shell';

describe('ProgressSteps', () => {
  it('comunica el paso activo a tecnologías de asistencia', async () => {
    const screen = await render(<ProgressSteps activeStep={2} />);

    expect(screen.getByLabelText('Paso 2 de 4: Búsqueda')).toBeTruthy();
    expect(screen.getByText('Registro')).toBeTruthy();
    expect(screen.getByText('Materiales')).toBeTruthy();
  });
});
