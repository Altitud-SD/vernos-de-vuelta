# Guía: Cómo Crear una Nueva Invitación en 3 Pasos

Cada invitación en **Mi Cita Digital** es completamente independiente, personalizada y cuenta con su propia ruta automática (`/tu-evento`).

---

## Paso 1: Crear la carpeta del evento
Crea una nueva carpeta dentro de `src/events/` con el slug deseado en minúsculas y con guiones:
```
src/events/xv-tiara-brazda/
```

---

## Paso 2: Crear `data.json` y `theme.json`

### `data.json`
Copia el archivo `data.json` de `boda-tini-rodri` como base y personaliza:
- Nombres de los agasajados (`general.hosts`)
- Tipo de celebración: `"xv"`, `"boda"`, `"bautismo"`, etc.
- Fecha, hora y lugares del itinerario
- Imágenes de hero y galería
- Datos de cuenta bancaria / alias
- Configuración de RSVP (Google Sheets y/o WhatsApp)

### `theme.json`
Define la personalidad visual del evento:
- `fonts.googleFontsUrl`: El link de Google Fonts que quieras importar.
- `fonts.heading` / `fonts.body` / `fonts.script`: Familias tipográficas.
- `colors`: Paleta de colores (`primary`, `secondary`, `accent`, `background`, `surface`, etc.).

---

## Paso 3: Definir el diseño en `Template.astro`

Tienes dos opciones:

### Opción A: Crear un diseño completamente nuevo y exclusivo
Escribe tu propio HTML / Tailwind en `src/events/xv-tiara-brazda/Template.astro`. Gracias a las variables CSS inyectadas por `BaseLayout`, puedes usar clases de Tailwind como:
- `bg-theme-background`
- `text-theme-primary`
- `font-heading`
- `font-script`
- `rounded-theme`

### Opción B: Reutilizar un diseño existente con nuevos datos
Si a un cliente le gusta el diseño de otra invitación (por ejemplo el de `boda-tini-rodri`), simplemente importa ese template:
```astro
---
// src/events/xv-tiara-brazda/Template.astro
import TemplateTiniRodri from '../boda-tini-rodri/Template.astro';
---

<TemplateTiniRodri {...Astro.props} />
```

¡Y listo! Astro generará automáticamente la URL `www.micitadigital.com/xv-tiara-brazda`.

