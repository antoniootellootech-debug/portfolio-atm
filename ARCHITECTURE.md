# ARCHITECTURE.md

Portfolio estático (`output: 'static'`) construido con **Astro + React + TypeScript (strict) + Tailwind CSS**, listo para desplegarse a coste **0 €/mes** en **Cloudflare Pages** o **Cloudflare Workers (Static Assets)**.

## 1. Estructura de carpetas

```text
├── public/
│   ├── _headers              # Cabeceras de seguridad (CSP, HSTS, X-Frame-Options, caché)
│   ├── robots.txt            # Reglas de indexación y ruta al sitemap
│   └── favicon.svg           # Icono SVG propio
├── src/
│   ├── data/
│   │   └── portfolio.ts      # ÚNICA fuente de verdad (identidad, proyectos, stack, timeline)
│   ├── styles/
│   │   ├── tokens.css        # Design tokens y paletas de acento (cian, verde, ambar)
│   │   └── global.css        # Estilos base, grano SVG, SpotlightCard y reduced-motion
│   ├── utils/
│   │   └── motion.ts         # Utilidades matemáticas (lerp, clamp) y detección de hardware
│   ├── components/
│   │   ├── motion/           # Primitivas reutilizables (CipherText, MagneticButton,
│   │   │                     # SpotlightCard, CustomCursor, ScrollProgress, RevealMask,
│   │   │                     # VelocityMarquee, BootSequence)
│   │   ├── interactive/      # HeroCanvas, Navbar, ProjectsLab, ProjectDrawer,
│   │   │                     # CommandPalette, TerminalOverlay, PortfolioApp
│   │   └── sections/         # Hero, Bento, Methodology (SVG scroll), Stack, Timeline, Contact
│   ├── layouts/
│   │   └── BaseLayout.astro  # SEO, Open Graph, fuentes y bootstrap anti-FOUC
│   └── pages/
│       └── index.astro       # Punto de entrada estático
├── astro.config.mjs
├── tailwind.config.mjs
└── tsconfig.json
```

## 2. Cómo editar el contenido

Todo el contenido visible está centralizado en `src/data/portfolio.ts`:

1. Busca los comentarios `// [EDITABLE]`.
2. Actualiza `identity` (nombre, correo, `pgpFingerprint`, `social.github`, `social.linkedin`, `seo.siteUrl`).
3. Ajusta `projects` (resumen, decisiones, lista de evidencias verificables, enlaces y nodos del diagrama SVG de arquitectura).
4. Completa `timeline` y `certifications` con datos reales.
5. Si quieres cambiar el dominio del sitemap, actualiza `site` en `astro.config.mjs` y `Sitemap:` en `public/robots.txt`.

## 3. Cómo ajustar la intensidad de las animaciones

- **Modo en directo:** cualquier visitante puede alternar `FX:Full / FX:Lite` desde la barra superior, desde `Ctrl+K` o ejecutando `motion reduced` en la terminal.
- **Accesibilidad:** si el sistema operativo tiene `prefers-reduced-motion: reduce`, el sitio desactiva automáticamente Lenis, cursor personalizado, secuencia de arranque, scramble y movimiento del Canvas.
- **Parámetros principales:**
  - `src/components/motion/BootSequence.tsx` → `duration = 920` (ms).
  - `src/components/interactive/HeroCanvas.tsx` → `baseCount`, `maxDist` y `pointerRadius`.
  - `src/components/motion/CustomCursor.tsx` → factor `lerp(..., 0.16)`.
  - `src/components/motion/SpotlightCard.tsx` → `maxTilt` (grados) y factor `lerp(..., 0.14)`.
  - `src/components/motion/MagneticButton.tsx` → prop `strength`.
  - `src/components/sections/MethodologySection.tsx` → `end: '+=2200'` (distancia de scroll del *pin* en escritorio).

## 4. Cómo añadir un comando a la Terminal

Edita `src/components/interactive/TerminalOverlay.tsx`:

1. Añade el nombre del comando al array `AVAILABLE_COMMANDS` (para autocompletado con `Tab`).
2. Añade un `case 'mi-comando':` dentro de `execute(raw)` usando `append([{ kind: 'output', text: '...' }])`.
3. Documéntalo en la salida del `case 'help':`.

## 5. Formulario de contacto (opcional)

- Sin variable de entorno, el formulario usa automáticamente un fallback `mailto:` (coste 0 € y cero dependencias externas).
- Si deseas envío directo por HTTP (por ejemplo con un Worker propio o Formspree), define `PUBLIC_CONTACT_ENDPOINT` en el entorno de build y **añade su origen a la directiva `connect-src`** en `public/_headers`.

## 6. Despliegue gratis en Cloudflare (0 €/mes)

### Opción A — Cloudflare Pages (recomendada)
1. Sube el repositorio a GitHub / GitLab.
2. En el panel de Cloudflare → **Workers & Pages** → **Create** → **Pages** → conecta el repo.
3. Configuración de build:
   - Framework preset: `Astro`
   - Build command: `npm run build`
   - Output directory: `dist`
4. Despliega. Cloudflare servirá automáticamente `dist/` junto con `public/_headers` y `public/robots.txt`.

### Opción B — Cloudflare Workers (Static Assets)
1. Instala Wrangler: `npm i -D wrangler`.
2. Crea `wrangler.jsonc` con `"assets": { "directory": "./dist" }`.
3. Ejecuta `npm run build && npx wrangler deploy`.
