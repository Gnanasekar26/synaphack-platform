"use client";

import { useEffect, useState } from "react";
<<<<<<< HEAD
import { api } from "@/lib/api";
import type { Event, EventCreateInput } from "@/lib/types";

export default function EventsPage() {
  const [items, setItems] = useState<Event[]>([]);
  const [form, setForm] = useState<{ title: string; description: string; startsAt: string; endsAt: string; organizerId: string }>({
    title: "",
    description: "",
    startsAt: "",
    endsAt: "",
    organizerId: "u1",
  });

  const load = () => api.listEvents().then(setItems);
  useEffect(() => {
    load();
  }, []);

  const create = async () => {
    if (!form.title || !form.startsAt || !form.endsAt) return alert("Fill title, startsAt, endsAt");

    // Convert datetime-local value to ISO string
    const payload: EventCreateInput = {
      title: form.title,
      description: form.description || undefined,
      startsAt: new Date(form.startsAt).toISOString(),
      endsAt: new Date(form.endsAt).toISOString(),
      organizerId: form.organizerId,
    };

    await api.createEvent(payload);
    setForm({ ...form, title: "", description: "" });
    load();
  };

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Events</h1>
      <div className="grid gap-2 max-w-xl">
        <input
          className="border p-2"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
        />
        <input
          className="border p-2"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
        />
        <label>Starts At</label>
        <input
          type="datetime-local"
          className="border p-2"
          value={form.startsAt}
          onChange={(e) => setForm((f) => ({ ...f, startsAt: e.target.value }))}
        />
        <label>Ends At</label>
        <input
          type="datetime-local"
          className="border p-2"
          value={form.endsAt}
          onChange={(e) => setForm((f) => ({ ...f, endsAt: e.target.value }))}
        />
        <button onClick={create} className="bg-black text-white px-3 py-2 rounded">
          Create Event
        </button>
      </div>
      <div className="mt-6 space-y-2">
        {items.map((ev) => (
          <div key={ev.id} className="border p-3 rounded">
            <div className="font-medium">{ev.title}</div>
            <div className="text-sm text-gray-600">{ev.description}</div>
            <div className="text-xs">From: {new Date(ev.startsAt).toLocaleString()} → To: {new Date(ev.endsAt).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </main>
=======
import {api, Event } from "../../lib/api"; // relative path to api.ts

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await api.getEvents();
        setEvents(data);
      } catch (error: unknown) {
        console.error("Failed to fetch events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) return <p>Loading events...</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Events</h1>
      {events.length === 0 ? (
        <p>No events found.</p>
      ) : (
        <ul>
          {events.map((event) => (
            <li key={event.id} className="mb-4">
              <strong>{event.title}</strong>
              {event.description && ` - ${event.description}`} <br />
              <small>
                {new Date(event.startsAt).toLocaleString()} -{" "}
                {new Date(event.endsAt).toLocaleString()}
              </small>
            </li>
          ))}
        </ul>
      )}
    </div>
>>>>>>> 9cca349 (frontend update)
  );
}
