/**
 * Utilidades para generación de enlaces y descargas de calendario (.ics y Google Calendar)
 */

export interface CalendarEventData {
  title: string;
  description: string;
  location: string;
  startDateIso: string; // Ej: "2026-11-28T17:30:00-03:00"
  durationHours?: number;
}

/** Formatea una fecha a formato UTC compacto para calendarios (YYYYMMDDTHHmmssZ) */
function formatToUtcCalendar(date: Date): string {
  return date.toISOString().replace(/-|:|\.\d\d\d/g, '');
}

/** Genera la URL para añadir directamente a Google Calendar */
export function getGoogleCalendarUrl(event: CalendarEventData): string {
  const start = new Date(event.startDateIso);
  const duration = event.durationHours || 8;
  const end = new Date(start.getTime() + duration * 60 * 60 * 1000);

  const startUtc = formatToUtcCalendar(start);
  const endUtc = formatToUtcCalendar(end);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${startUtc}/${endUtc}`,
    details: event.description,
    location: event.location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Genera el contenido de un archivo .ics estándar para Apple Calendar / Outlook / Celulares */
export function generateIcsContent(event: CalendarEventData): string {
  const start = new Date(event.startDateIso);
  const duration = event.durationHours || 8;
  const end = new Date(start.getTime() + duration * 60 * 60 * 1000);

  const startUtc = formatToUtcCalendar(start);
  const endUtc = formatToUtcCalendar(end);
  const nowUtc = formatToUtcCalendar(new Date());

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mi Cita Digital//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${start.getTime()}@micitadigital.com`,
    `DTSTAMP:${nowUtc}`,
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.description.replace(/\n/g, '\\n')}`,
    `LOCATION:${event.location}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

