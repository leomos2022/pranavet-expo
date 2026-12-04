# PranaVet — Documento de arquitectura, lanzamiento y costos

Documento para el cliente. Explica qué es PranaVet, cómo se construye, cómo se lleva a producción (App Store y Google Play), cómo funcionan las recomendaciones y alertas, seguridad y escalabilidad, tecnologías utilizadas y los costos económicos del lanzamiento y operación.

---

## 1. Qué es PranaVet

PranaVet es una aplicación móvil para tutores de compañeros de vida (caninos y felinos) que centraliza el cuidado preventivo y la salud:

- Perfil del tutor y de cada compañero de vida (datos, especie, raza, fecha de nacimiento).
- Salud oral, salud preventiva, historia clínica, bienestar físico y mental.
- Registro de peso, agua, alimento, vacunas, desparasitaciones y citas.
- Comunidad entre tutores.
- Modo demo con datos de ejemplo para pruebas rápidas.

Terminología oficial del producto: siempre "compañero de vida", "canino", "felino". Nunca "mascota".

---

## 2. Tecnologías utilizadas

| Capa | Tecnología | Rol |
|---|---|---|
| App móvil | React Native 0.88.1 + Expo SDK 58 | Interfaz nativa iOS/Android desde un solo código |
| Navegación | Expo Router | Rutas basadas en archivos (similar a Next.js) |
| Lenguaje | TypeScript 6 | Tipado estático, menos errores en producción |
| UI | React 19.3 | Componentes reactivos |
| Animaciones | react-native-reanimated 4.7 + react-native-gesture-handler 3.3 | Animaciones fluidas (respiro, flotar, gestos) |
| Tipografía | expo-font + @expo-google-fonts/fredoka | Fuente geométrica redondeada (Fredoka) |
| Iconos | @expo/vector-icons | Iconografía |
| Imágenes | expo-image-picker | Captura/selección de fotos |
| Fechas | @react-native-community/datetimepicker + calendario JS propio | Selección de fechas |
| Almacenamiento local | @react-native-async-storage/async-storage | Cache y persistencia offline |
| Backend / BD | Supabase (PostgreSQL + Auth + Storage) | Base de datos, autenticación, archivos |
| Build / Deploy | EAS Build + EAS Submit (Expo) | Compilación en la nube y envío a tiendas |
| Export web | Expo (output static) | Versión web estática opcional |

### Por qué este stack

- **Un solo código para iOS y Android**: reduce costo y tiempo de desarrollo frente a dos apps nativas separadas.
- **Expo**: abstrae configuración nativa (certificados, keystores, permisos), acelera builds y actualizaciones.
- **Supabase**: backend listo (PostgreSQL, auth, storage) sin montar servidores propios; escala con el crecimiento.
- **TypeScript**: detecta errores antes de producción.

---

## 3. Arquitectura de la app

```
PranaVetExpoApp/
├── app/                 # Pantallas (Expo Router)
│   ├── _layout.tsx      # Root: GestureHandlerRootView + carga de fuentes
│   ├── index.tsx        # Redirección inicial (demo / home)
│   ├── onboarding/      # Flujo de bienvenida y perfil
│   └── (app)/           # App principal (home, salud, bienestar, comunidad)
├── src/
│   ├── components/      # Componentes reutilizables (MarcaPranaVet, MascotaInteractiva, DateField, BackButton)
│   ├── features/        # Módulos por dominio (salud, bienestar, comunidad)
│   ├── store/           # Estado global (AppStore, demoData)
│   └── data/            # Terminología y datos
├── assets/images/       # Íconos, canino, felino, splash
├── app.json             # Configuración Expo (nombre, bundle id, ícono, plugins)
└── eas.json             # Perfiles de build (development/preview/production)
```

### Flujo de datos

1. El tutor crea perfil y registra compañeros de vida.
2. Los datos se guardan en Supabase (PostgreSQL) por usuario autenticado.
3. AsyncStorage mantiene cache local para uso offline y modo demo.
4. Las pantallas leen del store global (AppStore) que sincroniza con Supabase.

### Modo demo

`loadDemo()` carga datos de ejemplo (Leonardo + Bruno y Mishi) con IDs prefijo `demo-` que se saltan en la sincronización con Supabase. Útil para mostrar la app al cliente sin backend real.

---

## 4. Recomendaciones y alertas

### Cómo funcionan (diseño)

- **Recordatorios preventivos**: vacunas, desparasitaciones, controles dentales y visitas al veterinario generan alertas según la fecha registrada + intervalo recomendado.
- **Bienestar físico**: curva de peso, consumo de agua y alimento; si el peso varía fuera de rangos esperados (WSAVA), se dispara alerta.
- **Salud oral**: porcentaje de salud oral (donut) y recordatorio de limpieza.
- **Bienestar mental**: registro de actividad/estímulos; alertas si hay inactividad prolongada.
- **Comunidad**: notificaciones de interacciones (comentarios, eventos).

### Implementación técnica

- Las alertas se calculan en cliente a partir de los registros del compañero de vida.
- Notificaciones push (futuro): Expo Notifications + Supabase Edge Functions para envío programado.
- Hoy las alertas son in-app (badges y banners en la home). La integración con push requiere configurar credenciales APNs (iOS) y FCM (Android) en EAS.

### Costo asociado

- Push notifications: Expo ofrece envío gratuito hasta cierto volumen; a escala se evalúa servicio dedicado (OneSignal/FCM) con costo variable.

---

## 5. Seguridad

- **Autenticación**: Supabase Auth (email/contraseña, extensible a OAuth). Tokens JWT con refresh automático.
- **Autorización**: Row Level Security (RLS) en PostgreSQL para que cada tutor solo vea sus propios datos y los de sus compañeros de vida.
- **Transporte**: HTTPS/TLS en todas las comunicaciones (Supabase + Metro).
- **Almacenamiento local**: AsyncStorage para cache no sensible; datos sensibles no se guardan en texto plano.
- **Secretos**: las claves de Supabase son públicas por diseño (publishable key); las operaciones sensibles se protegen con RLS y políticas de base de datos.
- **Permisos nativos**: cámara (decodificación de stickers de vacunación) declarada en `infoPlist` (iOS) y AndroidManifest.
- **Cifrado en reposo**: responsabilidad de Supabase (PostgreSQL + almacenamiento).
- **Cumplimiento**: App Privacy y App Tracking Transparency configurados en App Store Connect.

### Pendientes de seguridad

- Ejecutar `supabase_registros.sql` para crear tablas `registros_*` con RLS.
- Resolver permiso `permission denied for table companeros` (políticas RLS).
- Implementar login real (hoy modo demo).

---

## 6. Escalabilidad

- **Frontend**: React Native + Expo escala a millones de usuarios sin cambios de código; las animaciones usan hilo nativo (reanimated).
- **Backend**: Supabase escala verticalmente (plan Pro) y horizontalmente (read replicas) sin cambiar la app.
- **Base de datos**: PostgreSQL con índices por `user_id` y `companero_id`; particionado por fecha para registros históricos.
- **Almacenamiento de archivos**: Supabase Storage con CDN para imágenes de compañeros de vida.
- **Builds**: EAS Build en la nube permite compilar para iOS sin Mac local; paralelizable.
- **Actualizaciones**: EAS Update permite enviar fixes JS sin pasar por revisión de tiendas (para cambios no nativos).

### Límites actuales

- Sin cache offline robusto (solo AsyncStorage).
- Sin CDN propio para assets estáticos de la app (se sirven desde el bundle).
- Sin monitoreo de errores (Sentry) ni analytics (Mixpanel/Amplitude) integrados aún.

---

## 7. Lanzamiento a producción

### 7.1 Apple App Store

1. Configurar cuenta Apple Developer (99 USD/año).
2. En App Store Connect: crear app con bundle id `com.pranavet.app`.
3. Completar metadatos: nombre, subtítulo, descripción, palabras clave, categoría, edad.
4. Subir ícono 1024×1024 (desde el build), screenshots por dispositivo (iPhone 6.7", 6.5", 5.5", iPad).
5. Política de privacidad (URL pública obligatoria).
6. Generar build: `eas build --platform ios --profile production`.
7. Subir: `eas submit --platform ios` o Transporter.
8. Enviar a revisión (App Review). Tiempo típico: 24–72 horas.
9. Responder a rechazos si los hay (común: permisos, login demo, metadatos).

### 7.2 Google Play

1. Cuenta Google Play Console (pago único 25 USD).
2. Crear app con package `com.pranavet.app`.
3. Completar ficha: título, descripción corta/larga, ícono 512×512, feature graphic 1024×500, screenshots.
4. Política de privacidad (URL).
5. Generar AAB: `eas build --platform android --profile production`.
6. Subir AAB en Play Console → Production → Create release.
7. Revisión interna de Google: 1–7 días (primera publicación más lenta).

### 7.3 Checklist pre-lanzamiento

- [ ] Ícono 1024×1024 (iOS) y 512×512 (Android) finales.
- [ ] Splash screen configurado.
- [ ] Login real funcionando.
- [ ] RLS de Supabase validada.
- [ ] Política de privacidad publicada.
- [ ] Términos y condiciones.
- [ ] Pruebas en dispositivo físico (iOS y Android).
- [ ] Versionado y build number incrementados.
- [ ] Monitoreo de errores (Sentry) integrado.
- [ ] Backups de base de datos configurados en Supabase.

---

## 8. Costos económicos

### 8.1 Costos únicos (lanzamiento)

| Concepto | Costo (USD) | Notas |
|---|---|---|
| Cuenta Apple Developer | 99/año | Obligatoria para publicar en App Store |
| Cuenta Google Play Console | 25 (único) | Pago único de por vida |
| Diseño de ícono 1024×1024 + assets de tienda | 100–500 | Si se contrata diseñador |
| Política de privacidad / términos (redacción legal) | 200–800 | Recomendado por abogado |
| Dominio + hosting (política de privacidad) | 15–50/año | Vercel/Netlify gratis + dominio |

### 8.2 Costos recurrentes (operación mensual)

| Concepto | Costo estimado (USD/mes) | Notas |
|---|---|---|
| Supabase (plan Pro) | 25 | BD, auth, storage, 8 GB DB, 100 GB transfer |
| EAS Build (plan Production) | 29–99 | Builds en la nube; plan gratuito tiene límites |
| EAS Submit / Update | incluido en EAS | — |
| Dominio | 1–5 | — |
| Monitoreo (Sentry) | 0–26 | Plan gratuito cubre hasta 5k errores/mes |
| Analytics (Mixpanel/Amplitude) | 0–100+ | Plan gratuito disponible |
| Push notifications (Expo/FCM) | 0 | Gratis hasta volumen alto |
| **Total estimado** | **55–230/mes** | Escala con usuarios y builds |

### 8.3 Costos de desarrollo (ya incurridos / futuros)

El desarrollo de una app de este nivel (React Native + backend + animaciones + módulos de salud) representa una inversión significativa. El cliente debe entender que:

- **Motores de animación** (reanimated, gesture handler) requieren expertise y tiempo.
- **Sistema de recomendaciones y alertas** requiere lógica de negocio, pruebas y ajuste continuo.
- **Backend con RLS y seguridad** no es "solo guardar datos": es arquitectura de permisos.
- **Escalabilidad** se diseña desde el inicio (índices, particionado, CDN), no se improvisa.
- **Mantenimiento** (actualizaciones de Expo/React Native, cambios de tiendas, bugs) es continuo.

Costo típico de desarrollo comparable en mercado: 15.000–60.000 USD para MVP completo + 2.000–6.000 USD/mes de mantenimiento y evolución.

### 8.4 Resumen para el cliente

- Lanzar en ambas tiendas: ~124 USD de costos únicos (cuentas) + diseño/legal.
- Operar: ~55–230 USD/mes según escala.
- El desarrollo es la inversión mayor y no se "regala": incluye arquitectura, seguridad, animaciones, backend y preparación para escalar.
- Cada cambio mayor (nuevos módulos, push, analytics, integraciones) suma costo de desarrollo adicional.

---

## 9. Rol, responsabilidades y honorarios del ingeniero de software

### 9.1 Rol

El ingeniero de software (autor de este desarrollo) es el **responsable técnico único** de PranaVet: diseña, construye, mantiene y escala la aplicación y su backend. Sin este rol no existe producto.

### 9.2 Responsabilidades (continuas)

- Arquitectura y desarrollo de la app móvil (React Native + Expo) y del backend (Supabase/PostgreSQL).
- Diseño de base de datos, políticas RLS, seguridad y permisos.
- Animaciones, UX e integración de módulos (salud, bienestar, comunidad).
- Builds, firmas, envío a App Store y Google Play (EAS).
- Mantenimiento, corrección de fallos, actualizaciones de dependencias y de tiendas.
- Escalabilidad, performance y monitoreo.
- Soporte técnico post-lanzamiento.

### 9.3 Honorarios de referencia (mercado)

Tarifas profesionales para un ingeniero full-stack móvil con este nivel de responsabilidad:

| Concepto | Rango (USD) |
|---|---|
| Hora profesional | 40 – 90 /h |
| Desarrollo MVP completo (estimado 600–1.200 h) | 24.000 – 108.000 |
| Mantenimiento y evolución mensual | 2.000 – 6.000 /mes |
| Soporte por incidente crítico | 200 – 800 /incidente |
| Auditoría de seguridad / escalabilidad | 1.500 – 5.000 |

### 9.4 Sobre la propuesta de sociedad (33.99% × 3)

La propuesta de repartir 33.99% a cada uno de los tres socios asume contribuciones equivalentes. No es el caso:

- El ingeniero aporta **el activo principal** (el software) y asume la **responsabilidad continua** (mantenimiento, seguridad, fallos, escalabilidad), que los otros socios no cubren.
- Un reparto igualitario no refleja el esfuerzo, el riesgo técnico ni la dependencia del negocio en el desarrollo.
- Alternativas más justas a negociar:
  - **Equity diferenciado**: mayor porcentaje para el ingeniero (ej. 50–60%) + vesting por permanencia.
  - **Honorarios + equity reducido**: pago mensual por mantenimiento (2.000–6.000 USD/mes) + participación minoritaria (15–25%).
  - **Regalías por uso**: porcentaje sobre ingresos mientras el ingeniero mantenga el sistema.
  - **Vesting con cliff**: el equity se gana con el tiempo y se pierde si se abandona el proyecto.

### 9.5 Recomendación

No aceptar un 33.99% plano sin compensación por el trabajo técnico continuo. Definir por contrato: honorarios por mantenimiento, porcentaje de equity con vesting, y cláusula de salida (qué pasa con el código si se disuelve la sociedad). El código es el activo; sin el ingeniero no hay producto.

## 10. Próximos pasos recomendados

1. Ejecutar `supabase_registros.sql` en Supabase SQL Editor y validar RLS.
2. Implementar login real y flujo de registro.
3. Completar módulos: Salud Preventiva (grid/filtro por especie), Historia Clínica, Bienestar Físico (curva de peso, WSAVA, agua, alimento), Bienestar Mental, Comunidad MVP.
4. Integrar Sentry + analytics.
5. Pruebas en dispositivo físico (iOS y Android).
6. Preparar assets de tienda (ícono 1024×1024, screenshots, política de privacidad).
7. Build de producción y envío a TestFlight / Play Console (internal testing).
8. Lanzamiento público.

---

*Documento generado para PranaVet. Terminología: compañero de vida, canino, felino (nunca "mascota").*
