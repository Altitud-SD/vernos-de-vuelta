# Sistema de Confirmación de Asistencia (RSVP) sin Base de Datos

En **Mi Cita Digital**, las confirmaciones de asistencia están diseñadas para que los anfitriones (novios, quinceañeras, etc.) puedan ver en tiempo real quiénes confirman, con cuántos acompañantes van y sus restricciones de menú, **sin pagar un solo centavo por bases de datos, servidores ni servicios SaaS costosos**.

---

## Métodos Disponibles

En el archivo `data.json` de cada invitación puedes configurar:

```json
"rsvp": {
  "submissionMethod": "hybrid" // 'google-sheets' | 'whatsapp' | 'hybrid'
}
```

### 1. Planilla de Google Sheets (Recomendado)
- **Costo:** $0 / mes para siempre.
- **Acceso:** Los novios abren la planilla en la app de Google Sheets desde su celular (iOS/Android) o computadora.
- **Ventajas:** Permite filtrar celíacos/vegetarianos, sumar automáticamente el total de asistentes, ver fecha y hora de confirmación y ordenar por apellido.

#### Pasos de configuración (2 minutos):
1. Crea una hoja en Google Drive (ej: `Confirmaciones Boda Tini & Rodri`).
2. En la fila 1 escribe los encabezados:
   - A1: Fecha de Envío
   - B1: Nombre y Apellido
   - C1: Asistencia (Sí / No)
   - D1: Cantidad Acompañantes
   - E1: Nombres Acompañantes
   - F1: Restricciones Alimentarias
   - G1: Canción Sugerida
   - H1: Mensaje
   - I1: Evento
3. En Google Sheets ve a **Extensiones > Apps Script**.
4. Copia el código que está en `scripts/google-apps-script-rsvp.js` y pégalo allí.
5. Haz clic en el botón azul **Implementar > Nueva implementación**.
6. Selecciona tipo **Aplicación web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
7. Copia la URL generada (termina en `/exec`).
8. Pégala en `data.json` en `rsvp.googleSheetWebhookUrl`.

---

### 2. Mensaje Directo de WhatsApp
- En `data.json` configuras:
  ```json
  "whatsappPhone": "5491155551234"
  ```
- Al presionar enviar, se genera un mensaje de WhatsApp redactado automáticamente con todos los datos seleccionados en el formulario y se abre la conversación directa con los novios o wedding planner.

---

### 3. Modo Híbrido (Dual)
Envía la fila a Google Sheets para que quede el registro ordenado y simultáneamente ofrece el botón para enviar la copia por WhatsApp a los novios.

