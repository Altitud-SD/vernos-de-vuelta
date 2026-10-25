# Mi Cita Digital 💌

Plataforma modular para invitaciones digitales exclusivas, interactivas y 100% personalizables construida con **Astro** y **TailwindCSS**.

---

## 🏛️ Arquitectura del Proyecto

Cada invitación vive en su propia subcarpeta dentro de `src/events/[slug]` y es enrutada automáticamente hacia `www.micitadigital.com/[slug]`:

```
mi-cita-digital/
├── src/
│   ├── events/
│   │   └── boda-tini-rodri/            # Carpeta exclusiva de la invitación
│   │       ├── data.json               # Datos personales desacoplados (textos, fechas, fotos, rsvp)
│   │       ├── theme.json              # Colores, fuentes de Google Fonts y estilo visual
│   │       └── Template.astro          # Estructura del diseño (recibe { data, theme })
│   ├── layouts/
│   │   └── BaseLayout.astro            # Inyección de SEO, fuentes y variables CSS del tema
│   ├── pages/
│   │   ├── index.astro                 # Portal de inicio (listado de invitaciones)
│   │   └── [slug].astro                # Enrutador dinámico automático
│   └── types/
│       ├── invitation.ts               # Tipado TypeScript estricto de data.json
│       └── theme.ts                    # Tipado TypeScript de theme.json
├── scripts/
│   └── google-apps-script-rsvp.js      # Webhook gratuito para Google Sheets
└── docs/
    ├── RSVP_GOOGLE_SHEETS.md           # Guía para confirmaciones sin bases de datos
    └── GUIA_NUEVA_INVITACION.md        # Cómo crear una nueva tarjeta en 3 pasos
```

---

## 🚀 Comandos Rápidos

```bash
# Iniciar servidor de desarrollo local
pnpm run dev

# Compilar proyecto y verificar tipos
pnpm run build

# Previsualizar la compilación de producción
pnpm run preview
```

---

## 🎨 Personalización y Reutilización

1. **Diseños Únicos:** Cada invitación puede tener su propio `Template.astro` con HTML y Tailwind completamente diferente (nada de plantillas rígidas ni repetitivas).
2. **Reutilización:** Si otra persona quiere el mismo diseño de `boda-tini-rodri`, simplemente importa su `Template.astro` en la nueva carpeta y cambia únicamente `data.json` y `theme.json`.
3. **Variables CSS Dinámicas:** `theme.json` inyecta automáticamente variables que Tailwind consume con clases como:
   - `bg-theme-background`, `bg-theme-surface`
   - `text-theme-primary`, `text-theme-text-main`
   - `font-heading`, `font-body`, `font-script`
   - `rounded-theme`

---

## 📋 Confirmaciones de Asistencia (RSVP) sin Costo

Incluye integración directa con **Google Sheets** (mediante un script gratuito de Apps Script) y/o **WhatsApp Directo**, permitiendo a los novios gestionar invitados, acompañantes y celíacos/veganos en tiempo real sin bases de datos ni suscripciones. Ver [Guía de RSVP](docs/RSVP_GOOGLE_SHEETS.md).

