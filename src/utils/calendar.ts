export interface CalendarEventParams {
  title: string;
  startDate: string;
  durationHours?: number;
  location?: string;
  description?: string;
}

export function generateGoogleCalendarUrl({
  title,
  startDate,
  durationHours = 6,
  location = '',
  description = '',
}: CalendarEventParams): string {
  const start = new Date(startDate);
  const end = new Date(start.getTime() + durationHours * 60 * 60 * 1000);

  const formatIso = (date: Date) =>
    date.toISOString().replace(/-|:|\.\d\d\d/g, '');

  const startFormatted = formatIso(start);
  const endFormatted = formatIso(end);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${startFormatted}/${endFormatted}`,
    details: description,
    location: location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}