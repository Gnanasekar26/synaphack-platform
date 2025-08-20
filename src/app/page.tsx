"use client";

import { useEffect, useState } from "react";
import { api, Event, Health } from "@/lib/api";
import Link from "next/link";

export default function Home() {
  const [health, setHealth] = useState<Health | null>(null);
  const [err, setErr] = useState<string>("");
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    api.health().then(setHealth).catch(e => setErr(String(e)));
    api.getEvents().then(setEvents).catch(e => console.error(e));
  }, []);

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">SynapHack Dashboard</h1>
      <div className="text-sm text-gray-600">API: {process.env.NEXT_PUBLIC_API_BASE}</div>

      {/* Health section */}
      <div className="p-3 rounded border">
        <div className="font-semibold">Health</div>
        {health ? (
          <pre className="text-sm">{JSON.stringify(health, null, 2)}</pre>
        ) : (
          <div>Checking...</div>
        )}
        {err && <div className="text-red-600">{err}</div>}
      </div>

      {/* Events section */}
      <div className="p-3 rounded border">
        <div className="font-semibold">Events</div>
        {events.length > 0 ? (
          <ul className="space-y-2">
            {events.map(event => (
              <li key={event.id} className="p-2 border rounded">
                <div className="font-semibold">{event.title}</div>
                {event.description && <div className="text-sm">{event.description}</div>}
                <div className="text-xs text-gray-500">
                  {new Date(event.startsAt).toLocaleString()} - {new Date(event.endsAt).toLocaleString()}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div>No events found</div>
        )}
      </div>

      {/* Navigation links */}
      <nav className="flex gap-3">
        <Link className="underline" href="/events">Events</Link>
        <Link className="underline" href="/teams">Teams</Link>
        <Link className="underline" href="/problems">Problems</Link>
        <Link className="underline" href="/submissions">Submissions</Link>
      </nav>
    </main>
  );
}
