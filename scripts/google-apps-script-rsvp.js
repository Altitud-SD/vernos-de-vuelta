/**
 * ==============================================================================
 * MI CITA DIGITAL - WEBHOOK GRATUITO PARA GOOGLE SHEETS (RSVP)
 * ==============================================================================
 * Este script se pega en Google Sheets para recibir confirmaciones de asistencia
 * en tiempo real sin bases de datos, sin servidores ni costos mensuales.
 * 
 * INSTRUCCIONES DE INSTALACIÓN (2 MINUTOS):
 * 1. Crea una hoja de cálculo en Google Sheets (ej: "Confirmaciones Boda Tini & Rodri").
 * 2. En la primera fila (encabezados), escribe en las columnas A hasta I:
 *    A1: Fecha de Envío
 *    B1: Nombre y Apellido
 *    C1: Asistencia (Sí / No)
 *    D1: Cantidad Acompañantes
 *    E1: Nombres Acompañantes
 *    F1: Restricciones Alimentarias
 *    G1: Canción Sugerida
 *    H1: Mensaje para los novios
 *    I1: Evento / Slug
 * 3. En el menú superior de Google Sheets, ve a: Extensiones -> Apps Script.
 * 4. Borra el código que aparezca y pega este archivo completo.
 * 5. Haz clic en "Implementar" (arriba a la derecha) -> "Nueva implementación".
 * 6. En el engranaje "Seleccionar tipo", elige: "Aplicación web".
 * 7. Configura:
 *    - Descripción: "Webhook RSVP"
 *    - Ejecutar como: "Yo" (tu cuenta)
 *    - Quién tiene acceso: "Cualquier persona" (importante para recibir el formulario)
 * 8. Haz clic en "Implementar", autoriza los permisos y copia la URL de la aplicación web
 *    (ej: https://script.google.com/macros/s/AKfycb.../exec).
 * 9. Pega esa URL en el archivo `data.json` en el campo `googleSheetWebhookUrl`.
 * ==============================================================================
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    var timestamp = new Date();
    var name = data.name || '';
    var attends = data.attends ? 'Sí' : 'No';
    var companionsCount = data.companionsCount || 0;
    var companionsNames = data.companionsNames || '';
    var dietary = data.dietary || 'Ninguna';
    var song = data.song || '';
    var message = data.message || '';
    var eventSlug = data.eventSlug || '';

    sheet.appendRow([
      timestamp,
      name,
      attends,
      companionsCount,
      companionsNames,
      dietary,
      song,
      message,
      eventSlug
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success', row: sheet.getLastRow() }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'active', message: 'Webhook de Mi Cita Digital operativo.' }))
    .setMimeType(ContentService.MimeType.JSON);
}

