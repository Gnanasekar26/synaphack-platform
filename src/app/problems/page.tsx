"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { Problem, ProblemCreateInput } from "@/lib/types";

export default function ProblemsPage() {
  const [eventId, setEventId] = useState("");
  const [list, setList] = useState<Problem[]>([]);
  const [form, setForm] = useState<{ eventId: string; title: string; description: string; tags: string; maxScore: string }>(
    { eventId: "", title: "", description: "", tags: "", maxScore: "" }
  );

  const load = () => api.listProblems(eventId || undefined).then(setList);
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventId]);

  const create = async () => {
    if (!form.eventId || !form.title) return alert("eventId & title required");

    const maxScoreNum = form.maxScore ? Number(form.maxScore) : undefined;
    const payload: ProblemCreateInput = {
      eventId: form.eventId,
      title: form.title,
      description: form.description || undefined,
      tags: form.tags ? form.tags.split(",").map((s) => s.trim()).filter(Boolean) : [],
      maxScore: typeof maxScoreNum === "number" && !Number.isNaN(maxScoreNum) ? maxScoreNum : undefined,
    };

    await api.createProblem(payload);
    setForm({ ...form, title: "", description: "", tags: "", maxScore: "" });
    setEventId(form.eventId);
    load();
  };

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Problems</h1>

      <div className="flex gap-2 items-end">
        <input className="border p-2" placeholder="Filter by eventId" value={eventId} onChange={(e) => setEventId(e.target.value)} />
        <button className="border px-3 py-2 rounded" onClick={load}>Refresh</button>
      </div>

      <div className="grid gap-2 max-w-xl mt-4">
        <input
          className="border p-2"
          placeholder="eventId"
          value={form.eventId}
          onChange={(e) => setForm((f) => ({ ...f, eventId: e.target.value }))}
        />
        <input
          className="border p-2"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
        />
        <textarea
          className="border p-2"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
        />
        <input
          className="border p-2"
          placeholder="tags (comma separated)"
          value={form.tags}
          onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
        />
        <input
          className="border p-2"
          placeholder="maxScore"
          value={form.maxScore}
          onChange={(e) => setForm((f) => ({ ...f, maxScore: e.target.value }))}
        />
        <button onClick={create} className="bg-black text-white px-3 py-2 rounded">Create Problem</button>
      </div>

      <div className="mt-6 space-y-2">
        {list.map((p) => (
          <div key={p.id} className="border p-3 rounded">
            <div className="font-medium">{p.title}</div>
            <div className="text-xs text-gray-600">eventId: {p.eventId}</div>
            <div className="text-sm">{p.description}</div>
            {p.tags?.length ? <div className="text-xs mt-1">tags: {p.tags.join(", ")}</div> : null}
            {p.maxScore != null ? <div className="text-xs">maxScore: {p.maxScore}</div> : null}
          </div>
        ))}
      </div>
    </main>
  );
}
