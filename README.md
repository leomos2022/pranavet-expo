# PranaVet · App Móvil (Expo)

App móvil PranaVet construida con **Expo Router** + **Supabase** + **TypeScript**.
Incluye los textos estructurados de Ángela Beltrán (Editado.docx) integrados.

---

## 📋 Requisitos previos

En tu Mac, antes de empezar:

```bash
node --version    # debe ser 18+ (recomendado 20)
npx --version     # debe responder sin error
```

Si no tienes Node:

```bash
brew install node
```

Y en tu iPhone, descarga **Expo Go** desde la App Store (es gratis).

---

## 🚀 Arranque rápido (3 pasos)

### 1. Descomprime el ZIP

Descomprime `PranaVetExpoApp.zip` en tu carpeta de proyectos (por ejemplo `~/PranaVetApp`):

```bash
# Si descargaste el ZIP en ~/Downloads:
cd ~
unzip ~/Downloads/PranaVetExpoApp.zip
# Esto crea ~/PranaVetExpoApp/
mv PranaVetExpoApp PranaVetApp   # opcional: renombrar
cd PranaVetApp
```

### 2. Instala dependencias

```bash
npm install
```

La primera vez tarda 2-4 minutos. Si te pregunta algo, dale a "Yes" siempre.

### 3. Configura Supabase (opcional para demo)

La app funciona en **modo demo** (sin conexión a Supabase) si no configuras `.env`.
Si quieres conectar a Supabase para ver las razas reales:

```bash
cp .env.example .env
# Edita .env con tus credenciales de Supabase:
#   EXPO_PUBLIC_SUPABASE_URL=https://TU_PROYECTO.supabase.co
#   EXPO_PUBLIC_SUPABASE_ANON_KEY=TU_ANON_KEY_AQUI
```

Las credenciales las encuentras en:
**https://supabase.com/dashboard/project/_/settings/api**

### 4. Arranca Expo

```bash
npx expo start
```

Se abre un menú en la terminal con un **QR code**.

### 5. Prueba en tu iPhone

1. Abre la app **Expo Go** en tu iPhone.
2. Toca "Scan QR code".
3. Apunta al QR de la terminal.
4. La app PranaVet se carga en segundos.

> Si estás en la misma red Wi-Fi que tu Mac, tarda ~5 segundos.
> Si no, presiona `s` en la terminal para activar **Tunnel** (más lento pero funciona desde cualquier red).

---

## 📁 Estructura del proyecto

```
PranaVetApp/
├── app/                          # Expo Router (file-based routing)
│   ├── _layout.tsx              # Stack raíz
│   ├── index.tsx                # Redirect al onboarding
│   ├── onboarding/              # 8 pantallas de registro
│   │   ├── _layout.tsx
│   │   ├── pagina1_inicio.tsx       # Logo + slogan
│   │   ├── pagina2_hero.tsx         # Hero perro + gato
│   │   ├── pagina3_bienvenida.tsx   # Nombre del tutor
│   │   ├── pagina4_perfil_tutor.tsx # Email, ciudad, teléfono
│   │   ├── pagina5_eleccion_especie.tsx  # Canis familiaris vs Felis catus
│   │   ├── pagina6_datos_mascota.tsx     # Nombre, raza, sexo, nacimiento
│   │   ├── pagina7_datos_medicos.tsx     # Vacunas + desparasitación
│   │   └── pagina8_listo.tsx            # "X está listo" → entra a la app
│   └── (app)/                   # Tab bar inferior (4 pestañas)
│       ├── _layout.tsx          # Tabs navigator
│       ├── home.tsx             # Inicio
│       ├── salud_preventiva.tsx # Salud
│       ├── bienestar.tsx        # Bienestar (Físico + Mental)
│       └── comunidad.tsx        # Comunidad (placeholder enero 2027)
├── src/
│   ├── data/
│   │   └── PranaVet_Textos.ts   # Textos de Ángela (742 líneas)
│   ├── lib/
│   │   └── supabase.ts          # Cliente Supabase con graceful fallback
│   ├── components/              # Componentes reutilizables
│   │   ├── SectionCard.tsx
│   │   ├── PranaButton.tsx
│   │   ├── Pill.tsx
│   │   ├── SectionHeader.tsx
│   │   ├── InfoCallout.tsx
│   │   └── index.ts
│   └── theme/
│       └── colors.ts            # Paleta + tipografía + spacing
├── assets/images/               # Iconos y splash (placeholder)
├── app.json                     # Config Expo
├── package.json                 # Dependencias
├── babel.config.js
├── tsconfig.json
├── .env.example                 # Plantilla de variables Supabase
└── .gitignore
```

---

## 🎨 Decisiones técnicas

- **Expo Router 3.5** (file-based routing, el estándar actual de Expo).
- **Stack navigator** para onboarding (8 pantallas secuenciales) + **Tabs** para la app principal.
- **Supabase JS v2** con `safeQuery()` wrapper: si no hay credenciales, las queries devuelven `[]` y la app sigue siendo navegable (modo demo).
- **TypeScript estricto** + path alias `@/*` → `./src/*`.
- **Sin nativewind / tailwind** para evitar fricción de setup; estilos con `StyleSheet` puro.
- **Textos centralizados** en `src/data/PranaVet_Textos.ts` (742 líneas, 5 secciones: onboarding, salud_preventiva, bienestar_fisico, bienestar_mental, comunidad).

---

## ⚠️ Lo que está pendiente (MVP diciembre → enero 2027)

Según `PLAN_DESARROLLO_DICIEMBRE.md`:

### ✅ Listo para demo diciembre
- Onboarding completo (8 pantallas con textos reales de Ángela).
- Salud Preventiva navegable (vacunación, desparasitación, oral, historia clínica).
- Bienestar Físico (peso, condición corporal WSAVA 1-5, obesidad, nutrición canina/felina).
- Bienestar Mental (estado mental, comunicación felina con tabla de cola, etc.).
- Comunidad (placeholder teaser).

### ⏸️ Postpuesto a enero 2027
- Conexión real a las tablas de Supabase (`razas_predisposiciones`, `vacunas`, etc.). Por ahora se muestran placeholders donde irían los datos.
- Curva gráfica de peso (MVP solo registro numérico).
- Tabla etapas de vida FELINAS (Ángela pendiente enviar).
- Base de datos de productos desparasitantes colombianos.
- Comunidad funcional completa (Plan Pro).
- IA chat PranaVet+.
- Decodificador OCR de stickers de vacunación.

### 🔧 TODOs técnicos marcados en código
- `app/onboarding/pagina6_datos_mascota.tsx`: selector de raza desde Supabase (199 caninos, 116 felinos).
- `app/onboarding/pagina7_datos_medicos.tsx`: selector de especie heredado de página 5.
- `app/onboarding/pagina6_datos_mascota.tsx`: usar `expo-date-picker` en lugar de texto libre.
- Persistencia del onboarding en Supabase (tabla `tutores` + `companeros_vida`).

---

## 🐛 Solución de problemas

### `npx expo start` falla con error de versión de Node

Actualiza Node a 18+:

```bash
brew upgrade node
```

### El QR no carga en Expo Go

1. Verifica que iPhone y Mac están en la **misma red Wi-Fi**.
2. Si usas un VPN, desactívalo.
3. Prueba **Tunnel**: presiona `s` en la terminal donde corre `expo start`.
4. Si tampoco funciona, prueba el modo **Development Build** (más robusto):
   ```bash
   npx expo start --dev-client
   ```

### "Unable to resolve module" o error de dependencias

```bash
rm -rf node_modules .expo
npm install
npx expo start --clear
```

### Cambios en los textos no se reflejan

Los textos viven en `src/data/PranaVet_Textos.ts`. Tras editarlos, presiona `r` en la terminal de Expo o sacude el iPhone y toca "Reload".

---

## 📞 Contacto

- **Textos**: Ángela Beltrán (Editado.docx → PranaVet_Textos.ts).
- **Datos / Supabase**: proyecto Python de scraping + SQL seeds (en carpeta separada).
- **Desarrollo**: Leonardo.

---

**Versión:** 1.0.0
**Fecha:** 22 de noviembre 2026
**Próxima meta:** Demo navegable para Ángela y Mauricio, primera semana de diciembre 2026.
