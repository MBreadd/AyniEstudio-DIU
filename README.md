# AyniEstudio

AyniEstudio es un prototipo universal para coordinar microgrupos académicos dentro de la Biblioteca Central. Implementa el flujo S01–S08 del Entregable 4 con información completamente simulada.

## Experiencia

- En Android, iOS y navegadores móviles funciona como una app a pantalla completa.
- En escritorio web se presenta dentro de un celular simulado, acompañado por una guía contextual para la exposición.
- One Tap Request reutiliza las preferencias guardadas para iniciar una búsqueda con un solo toque.
- Elige «Necesito ayuda» o «Puedo apoyar» en el registro o en Preferencias. Explorar permite filtrar los grupos por curso, piso y cupos. Mi sesión muestra las solicitudes pendientes y los encuentros confirmados.
- Incluye registro editable, coincidencia A12, solicitud silenciosa, invitación, sesión, materiales y cierre.
- AsyncStorage conserva el escenario únicamente en el dispositivo.

## Ejecución local

Requisitos: Node.js 22.13 o superior y npm.

```bash
npm install
npm start
```

Desde el menú de Expo:

- Presiona `w` para abrir la versión web.
- Escanea el QR con Expo Go para abrir la app en un celular.
- También puedes ejecutar `npm run web` o `npm run android`.

## Guion de exposición

1. Pulsa **Iniciar búsqueda**, elige tu rol y selecciona **Guardar e iniciar búsqueda**.
2. Observa el estado breve de One Tap Request y abre el resultado **A12**.
3. Selecciona **Solicitar estudiar** y explica que la solicitud todavía no revela una mesa.
4. Prueba **Simular aceptación del grupo** desde la solicitud pendiente. Para ver la otra rama, vuelve al mapa con la sesión cerrada y usa **Simular invitación recibida**.
5. Acepta la invitación de A08 y revisa A12, A08, Tú, Zona B, Mesa 6 y los 24 minutos.
6. Abre **Materiales del grupo**, lee la guía y comparte la práctica de inventarios.
7. Regresa, finaliza la sesión y reinicia la demo si deseas repetirla.

Para demostrar el estado sin coincidencias, usa `Investigación Operativa` como curso e `Inventarios` como tema. Para mostrar los cupos, filtra por `Bases de datos` en el piso 1 y activa **Con cupos**.

## Despliegue en Vercel

El repositorio incluye `vercel.json`. Al importar el proyecto, Vercel ejecutará `npm run build`, publicará `dist/` y servirá las rutas estáticas con URLs limpias.

Configuración equivalente:

- Build command: `npm run build`
- Output directory: `dist`
- Framework preset: `Other`

No agregues un rewrite de SPA: Expo Router genera un archivo HTML para cada ruta.

## Verificación

```bash
npm run lint
npm run typecheck
npm test
npm run doctor
npm run build
```

## Privacidad y límites

No se utilizan backend, cuentas, geolocalización ni notificaciones reales. Antes de aceptar una invitación solo se muestran alias, curso, tema y zona; la mesa aparece después de formar la sesión. Los tiempos `01:58` y `24 min` son fijos para que la presentación sea repetible.
