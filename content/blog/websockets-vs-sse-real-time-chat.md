Use Server-Sent Events (SSE) when only the server needs to push updates, such as notifications, order status or AI replies. Use WebSockets when both sides send often, such as chat with typing indicators or live collaboration. Use plain polling when an update every 30 seconds is good enough, because it is the simplest to run.

## Side by side

| | Polling | SSE | WebSocket |
| --- | --- | --- | --- |
| Direction | Client asks | Server to client | Both ways |
| Runs over | Normal HTTP | Normal HTTP | Its own protocol after an HTTP upgrade |
| Reconnects by itself | Not needed | Yes, in browsers | You write it |
| Works on serverless hosting | Yes | Often, within time limits | Usually needs a separate service |
| Data type | Anything | Text | Text and binary |

## Three real decisions

**Vehicle locations on a dispatcher's map.** The office watches and the trucks report. Drivers send positions with ordinary HTTP requests, which can be queued when there is no signal. The office screen receives updates over SSE. WebSockets add little here.

**Chat between a driver and the office.** Both sides send, and people expect typing and read receipts. WebSockets fit, or a hosted service such as Supabase Realtime or Firebase if you would like to avoid running the servers.

**A dashboard of today's orders.** Poll every 30 seconds. Nobody will notice the difference, and there is nothing to maintain.

## SSE in a few lines

Server, as a Next.js route:

```js
export async function GET(request) {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      const timer = setInterval(async () => {
        const trips = await getActiveTrips();
        if (!request.signal.aborted) controller.enqueue(encoder.encode(`data: ${JSON.stringify(trips)}\n\n`));
      }, 5000);
      request.signal.addEventListener('abort', () => {
        clearInterval(timer);
        controller.close();
      });
    },
  });
  return new Response(stream, {
    headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' },
  });
}
```

Browser:

```js
const events = new EventSource('/api/trips/stream');
events.onmessage = (event) => showTrips(JSON.parse(event.data));
```

## Problems people meet later

- **SSE over HTTP/1.1:** browsers allow about six connections per site, so several open tabs can use them all. HTTP/2 removes that limit.
- **SSE and login:** the browser's `EventSource` cannot send custom headers. Use cookies, or read the stream with `fetch`.
- **WebSockets on several servers:** a message that reaches server A must get to users connected to server B. That needs a shared channel such as Redis.
- **Mobile apps in the background:** phones close idle connections. Neither option replaces push notifications.
- **Missed messages:** after a reconnect, fetch what was missed. Do not assume the live connection delivered everything.

## Common questions

### Is SSE outdated?

No. Many AI chat products stream their answers this way, because the text flows in one direction.

### Which one is faster?

For small updates, users cannot tell. WebSockets have less overhead per message, which matters at many messages per second.

Building something with live tracking? Start with [the logistics app checklist](/guides/logistics-app-development-requirements).
