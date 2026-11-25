# PranaVet — Contexto del proyecto (memoria para Kilo)

## Stack
- Expo SDK 58.0.26, React Native 0.88.1, Expo Router, TypeScript, React 19.3
- Supabase: `https://rmktrwhnqdfodczgenvh.supabase.co`, key `sb_publishable_DxQBAD52OkNk3r3_SsqRFA_-dm1Ia-z`
- IP local Metro: `192.168.1.9:8081`
- `npx tsc --noEmit`: limpio
- `npx expo export --platform ios`: exporta a `dist` sin errores
- Dependencias: al día (`expo install --check`)
- NO es git repo aún. Los cambios se guardan en disco al editar, pero no hay versionado.

## Archivos modificados recientemente
- `app/onboarding/pagina1_inicio.tsx`: fondo `#F2E8CF`, canino.png (300px) centrado encima de "PRANAVET" (sin círculo blanco ni borde), botones de ancho completo, usa `MarcaPranaVet` con fuente Fredoka_700Bold, slogan 24px.
- `src/components/MarcaPranaVet.tsx`: nuevo, renderiza "PRANAVET" con tipografía geométrica redondeada Fredoka (fontFamily por defecto `Fredoka_700Bold`), accesible, escalable.
- `src/components/MascotaInteractiva.tsx`: nuevo, canino con respiro en bucle suave (withRepeat+withTiming, escala 1.025, 2200ms) + flotar vertical ±6px, `isFocusedOnStart` con withSpring suave hacia abajo-izquierda, Gesture.Pan acotado ±22px con resorte al soltar. **Listo, integrado en pagina1_inicio.tsx. Limitación: con una sola imagen PNG estática (canino.png) no se pueden animar ojos/lengua/orejas/cola por separado como Duolingo; se necesitaría SVG con capas o múltiples PNGs desmontados.**
- `src/components/PersonajeInteractivo.tsx`: nuevo, renderiza imagen estática de canino o felino (PNG completo) sin animaciones. Las animaciones por capas se agregarán cuando las imágenes desmontadas estén limpias.
- `app/onboarding/pagina5_eleccion_especie.tsx`: integrado `PersonajeInteractivo` como vista previa estática cuando se selecciona canino o felino.
- `app/_layout.tsx`: envuelto con `<GestureHandlerRootView>` y carga fuentes `Fredoka_400Regular` + `Fredoka_700Bold` vía `useFonts`.
- `babel.config.js`: agregado plugin `'react-native-reanimated/plugin'`.
- `app/index.tsx`: agregado `import 'react-native-gesture-handler'` al inicio.
- `src/features/salud/SaludOral.tsx`: Donut mejorado (120px, arco con rotate -90deg, porcentaje centrado).
- `src/store/AppStore.tsx`: demo mode, `loadDemo()`, IDs `demo-` skip para Supabase sync.
- `src/store/demoData.ts`: `buildDemoData()` (Leonardo + Bruno y Mishi).
- `src/components/DateField.tsx`: calendario JS custom.
- `src/components/BackButton.tsx`: navegación atrás.
- `app/onboarding/pagina3_bienvenida.tsx`, `pagina4_perfil_tutor.tsx`: desbloqueados.

## Dependencias nuevas instaladas
- `react-native-reanimated`, `react-native-gesture-handler` (para animaciones y gestos)
- `expo-font`, `@expo-google-fonts/fredoka` (para tipografía Fredoka)

## Bloqueos abiertos
- Supabase writes: `permission denied for table companeros`; tablas `registros_*` no existen.
- Pendiente: ejecutar `supabase_registros.sql` en Supabase SQL Editor.
- No testado en dispositivo físico. Sin login real aún.

## Próximos pasos
1. Ejecutar `supabase_registros.sql` en Supabase SQL Editor.
2. Implementar: Salud Preventiva grid/filtro por especie, Historia Clínica frontend, Bienestar Físico (curva de peso, WSAVA, agua, alimento), Bienestar Mental, Comunidad MVP.
3. Probar en dispositivo físico.

## Terminología (obligatorio, nunca romper)
- Nunca usar la palabra "mascota" ni "mascotas" en código, UI, comentarios o documentación.
- Usar siempre "compañero de vida" o "compañeros de vida".
- En nombres de componentes, variables, assets y strings: evitar "mascota", usar "canino"/"felino" para las ilustraciones protagonistas y "compañero" para el animal del tutor.

## Comandos útiles
- `npx expo start` — iniciar Metro (QR para Expo Go).
- `npx expo start --tunnel` — si el cliente no está en la misma Wi-Fi.
- `npx tsc --noEmit` — typecheck.
- `npx expo export --platform ios` — exportar build iOS.

## Compartir con cliente
- Cliente instala Expo Go, escanea el QR de `npx expo start`.
- Para ver la pantalla de inicio (Comenzar / Ya tengo cuenta / modo demo), desinstalar la app o limpiar AsyncStorage, pues `app/index.tsx` redirige a `/(app)/home` si ya hay compañeros guardados.
