// Calendar Test only. Not part of Home Hub. It builds a calendar file for addresses under make/.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const m = new URL(e.request.url).pathname.match(/\/make\/event([12])\.ics$/);
  if (!m) return;
  const t = 'TEST ' + m[1] + ' - do not save';
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Calendar Test//EN', 'BEGIN:VEVENT', 'UID:sw' + m[1] + '@caltest',
    'DTSTAMP:20261224T000000Z', 'SUMMARY:' + t, 'DTSTART:20270115T100000', 'DTEND:20270115T110000',
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + t, 'TRIGGER:-PT1440M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n') + '\r\n';
  e.respondWith(new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } }));
});
